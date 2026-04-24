import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  Truck as TruckIcon, 
  ShieldCheck, 
  Droplets, 
  Users, 
  Wrench, 
  MessageSquare, 
  BookOpen, 
  Settings,
  Bell,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Hash,
  Filter,
  Send,
  MoreVertical,
  Calendar,
  DollarSign,
  TrendingDown,
  TrendingUp,
  Star,
  Phone,
  Search,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  CartesianGrid
} from 'recharts';
import L from 'leaflet';
import { 
  INITIAL_TRUCKS, 
  INITIAL_COMPLIANCE, 
  INITIAL_FUEL_LOGS, 
  INITIAL_DRIVERS, 
  INITIAL_ALERTS, 
  MECHANICS 
} from './data';
import { 
  Truck, 
  ComplianceRecord, 
  FuelLog, 
  Driver, 
  Alert, 
  Mechanic, 
  Booking, 
  ChatMessage 
} from './types';

// --- HELPERS ---

const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': case 'ok': return 'var(--status-ok)';
    case 'alert': case 'warning': return 'var(--status-warn)';
    case 'offline': case 'expired': case 'critical': return 'var(--status-crit)';
    default: return 'var(--status-off)';
  }
};

const getBadgeClass = (status: string) => {
  switch (status) {
    case 'active': case 'ok': return 'badge-ok';
    case 'alert': case 'warning': return 'badge-warn';
    case 'offline': case 'expired': case 'critical': return 'badge-crit';
    default: return 'badge-off';
  }
};

const getCountryEmoji = (country: string) => {
  switch (country) {
    case 'USA': return '🇺🇸';
    case 'Germany': return '🇩🇪';
    case 'Japan': return '🇯🇵';
    case 'Brazil': return '🇧🇷';
    case 'Australia': return '🇦🇺';
    case 'South Africa': return '🇿🇦';
    case 'UAE': return '🇦🇪';
    case 'UK': return '🇬🇧';
    case 'India': return '🇮🇳';
    case 'Singapore': return '🇸🇬';
    default: return '🏳️';
  }
};

// --- COMPONENTS ---

const Badge = ({ children, status, className = "", ...props }: { children: React.ReactNode; status: string; className?: string; [key: string]: any }) => (
  <span className={`badge ${getBadgeClass(status)} ${className}`} {...props}>
    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getStatusColor(status) }} />
    {children}
  </span>
);

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-2xl display text-text-primary mb-1">{title}</h2>
    <div className="accent-line" />
    {subtitle && <p className="text-text-secondary text-sm font-sans">{subtitle}</p>}
  </div>
);

const Card = ({ children, className = "", ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) => (
  <div className={`card ${className}`} {...props}>
    {children}
  </div>
);

// --- MODALS ---

const ModalWrapper = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box relative" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <h3 className="modal-title display">{title}</h3>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
};

// --- PAGES ---

const Dashboard = ({ 
  trucks, fuelLogs, alerts, compliance, setActivePage, setModal 
}: { 
  trucks: Truck[]; fuelLogs: FuelLog[]; alerts: Alert[]; compliance: ComplianceRecord[]; 
  setActivePage: (p: string) => void; setModal: (m: any) => void;
}) => {
  const activeTrucks = trucks.filter(t => t.status === 'active').length;
  const monthlyFuelCost = fuelLogs.reduce((acc, log) => acc + (log.actual * 1.2), 0);
  const complianceScore = Math.round((compliance.filter(c => c.status === 'ok').length / compliance.length) * 100);
  const openAlerts = alerts.filter(a => !a.resolved).length;
  const axoraScore = 74; // Calculated mock

  const kpis = [
    { label: 'Active Trucks', value: activeTrucks, trend: `/ ${trucks.length} trucks` },
    { label: 'Fuel Cost (Est)', value: formatCurrency(monthlyFuelCost), trend: 'Last 30 days' },
    { label: 'Compliance', value: `${complianceScore}%`, trend: 'Registry health' },
    { label: 'Live Alerts', value: openAlerts, trend: 'Unresolved' },
    { label: 'Axora Score', value: axoraScore, trend: 'Performance composite' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <header className="mb-10">
        <h1 className="text-3xl display mb-2">Good morning.</h1>
        <p className="text-text-secondary text-sm">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} — Your fleet is operating across 6 countries.
        </p>
        <div className="flex gap-4 mt-4">
          <Badge status="active">7 Active Users</Badge>
          <Badge status="critical">3 Critical Alerts</Badge>
          <Badge status="warning">5 Compliance Issues</Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-0 border-l border-gold-dim/20">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-bg-surface p-6 border-r border-b border-t border-gold-dim/20 relative">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold" />
            <p className="text-[10px] uppercase tracking-[0.12em] text-text-tertiary mb-3">{kpi.label}</p>
            <p className="text-3xl display text-text-primary mb-2 tabular-nums">{kpi.value}</p>
            <p className="text-[11px] text-text-tertiary">{kpi.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[450px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg display">Weekly Fuel Overview</h3>
            <button onClick={() => setActivePage('fuel')} className="text-[10px] uppercase text-gold hover:underline tracking-widest">Details</button>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => {
                const logs = fuelLogs.filter(l => l.day === day);
                return {
                  day,
                  expected: logs.length ? logs.reduce((acc, l) => acc + l.expected, 0) : 250,
                  actual: logs.length ? logs.reduce((acc, l) => acc + l.actual, 0) : 255,
                };
              })}>
                <XAxis dataKey="day" stroke="var(--text-tertiary)" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'var(--bg-raised)' }} contentStyle={{ backgroundColor: 'var(--bg-overlay)', borderColor: 'var(--gold-dim)', borderRadius: '0' }} itemStyle={{ fontSize: '12px' }} />
                <Bar dataKey="expected" fill="transparent" stroke="var(--gold)" strokeWidth={1} />
                <Bar dataKey="actual" fill="var(--gold)" fillOpacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="h-[450px] flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg display">Live Alerts</h3>
            <span className="text-[10px] px-2 py-0.5 bg-status-crit/10 text-status-crit border border-status-crit/20">
              {alerts.filter(a => !a.resolved).length} UNRESOLVED
            </span>
          </div>
          <div className="overflow-y-auto pr-2 space-y-4 flex-1">
            {alerts.filter(a => !a.resolved).map(alert => (
              <div key={alert.id} className="relative bg-bg-raised p-4 border border-transparent hover:border-gold-dim/30 transition-all">
                <div className={`absolute left-0 top-0 bottom-0 w-[2px] ${alert.type === 'critical' ? 'bg-status-crit' : alert.type === 'warning' ? 'bg-status-warn' : 'bg-status-ok'}`} />
                <div className="flex justify-between items-start mb-2">
                   <p className="text-[10px] text-gold font-mono uppercase tracking-widest">{alert.truckId}</p>
                   <p className="text-[10px] text-text-tertiary">{alert.time}</p>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed mb-3">{alert.message}</p>
                <button 
                  onClick={() => {/* handle dismiss in main state */}} 
                  className="text-[10px] text-gold hover:underline tracking-widest font-medium"
                >
                  DISMISS
                </button>
              </div>
            ))}
            {alerts.filter(a => !a.resolved).length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-text-tertiary">
                <CheckCircle2 size={32} className="mb-4 opacity-20" />
                <p className="text-sm italic">All clear. No active alerts.</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      <div className="flex gap-4">
        <button onClick={() => setModal({ type: 'logFuel' })} className="btn-primary">Log Fuel Entry</button>
        <button onClick={() => setActivePage('compliance')} className="btn-primary">View Compliance</button>
        <button onClick={() => setActivePage('mechanics')} className="btn-primary">Book Mechanic</button>
        <button onClick={() => setActivePage('assistant')} className="btn-primary">Ask Axora AI</button>
      </div>
    </motion.div>
  );
};

const FleetMap = ({ trucks }: { trucks: Truck[] }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'alert' | 'offline'>('all');

  useEffect(() => {
    if (mapRef.current && !leafletMap.current) {
      leafletMap.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([20, 0], 2);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(leafletMap.current);
    }

    // Clear existing markers
    leafletMap.current?.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker) {
        leafletMap.current?.removeLayer(layer);
      }
    });

    const filtered = trucks.filter(t => filter === 'all' || t.status === filter);

    filtered.forEach(truck => {
      const color = getStatusColor(truck.status);
      const marker = L.circleMarker([truck.lat, truck.lng], {
        radius: truck.status === 'active' ? 8 : truck.status === 'alert' ? 8 : 6,
        fillColor: color,
        color: 'rgba(201, 168, 76, 0.4)',
        weight: 1,
        fillOpacity: 0.85,
        className: truck.status === 'active' ? 'pulse-marker' : ''
      }).addTo(leafletMap.current!);

      marker.bindPopup(`
        <div class="p-3 bg-bg-surface text-text-primary font-sans">
          <p class="display text-lg mb-1">${truck.nickname}</p>
          <div class="accent-line w-8 my-2"></div>
          <p class="text-xs text-text-secondary mb-2">Driver: ${truck.driver}</p>
          <p class="text-[10px] text-gold font-mono mb-2">${truck.id}</p>
          <p class="text-xs">Location: ${truck.lastLocation}</p>
          <p class="text-xs mt-1">Status: <span style="color: ${color}">${truck.status.toUpperCase()}</span></p>
        </div>
      `, {
        className: 'custom-popup'
      });
    });

  }, [trucks, filter]);

  return (
    <div className="relative h-full w-full -m-8">
      <div ref={mapRef} className="h-full w-full bg-bg-base" />
      
      <div className="absolute top-8 left-8 z-[1000] w-64 bg-bg-surface/90 backdrop-blur-md border border-border-mid p-6">
        <h3 className="text-lg display mb-4">Fleet — {trucks.length} Vehicles</h3>
        <div className="overflow-y-auto max-h-[400px] space-y-3">
          {trucks.filter(t => filter === 'all' || t.status === filter).map(t => (
            <div 
              key={t.id} 
              className="flex items-center gap-3 p-2 hover:bg-bg-raised cursor-pointer transition-colors"
              onClick={() => leafletMap.current?.flyTo([t.lat, t.lng], 10)}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getStatusColor(t.status) }} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{t.nickname}</p>
                <p className="text-[10px] text-text-tertiary truncate">{getCountryEmoji(t.country)} {t.country}</p>
              </div>
              <p className="text-[10px] font-mono text-gold whitespace-nowrap">{t.status === 'active' ? `${t.speed} KM/H` : 'STATIONARY'}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-8 right-8 z-[1000] flex bg-bg-surface/90 backdrop-blur-md border border-border-mid">
        {(['all', 'active', 'alert', 'offline'] as const).map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-[10px] uppercase tracking-widest transition-all ${filter === f ? 'text-gold border-b border-gold' : 'text-text-tertiary hover:text-text-secondary'}`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- APP ---

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [trucks, setTrucks] = useState<Truck[]>(INITIAL_TRUCKS);
  const [compliance, setCompliance] = useState<ComplianceRecord[]>(INITIAL_COMPLIANCE);
  const [fuelLogs, setFuelLogs] = useState<FuelLog[]>(INITIAL_FUEL_LOGS);
  const [drivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modal, setModal] = useState<{ type: string; data?: any } | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');

  const callGemini = async (userMessage: string) => {
    const unresolvedAlerts = alerts.filter(a => !a.resolved);
    const complianceIssues = compliance.filter(c => c.status !== 'ok');
    const fuelAnomalies = fuelLogs.filter(f => ((f.actual - f.expected) / f.expected * 100) > 20);
    
    const fleetContext = `
You are Axora AI, an intelligent global fleet management assistant.
The fleet owner manages ${trucks.length} trucks across multiple countries.

LIVE FLEET STATUS:
${trucks.map(t => ` ${t.id} | ${t.driver} | ${t.status.toUpperCase()} | Fuel:${t.fuel}% | Speed:${t.speed}kmh | ${t.country} | Next service:${t.nextService}`).join('\n')}

UNRESOLVED ALERTS (${unresolvedAlerts.length}):
${unresolvedAlerts.map(a => ` [${a.type.toUpperCase()}] ${a.truckId}: ${a.message}`).join('\n')}

COMPLIANCE ISSUES (${complianceIssues.length}):
${complianceIssues.map(c => ` ${c.truckId} | ${c.type} | Expires: ${c.expiry} | Status: ${c.status}`).join('\n')}

DRIVER SCORES (worst first):
${[...drivers].sort((a,b) => a.score - b.score).map(d => ` ${d.name} | Score:${d.score}/100 | Hard brakes:${d.hardBrakes} | Fuel waste:$${d.fuelWaste}`).join('\n')}

FUEL ANOMALIES DETECTED: ${fuelAnomalies.length} incidents
${fuelAnomalies.map(f => ` ${f.truckId} | ${f.day}: Actual ${f.actual}L vs Expected ${f.expected}L | Variance: ${(((f.actual - f.expected) / f.expected) * 100).toFixed(0)}%`).join('\n')}

Instructions: Be concise and actionable. Use $ for money. Reference specific truck IDs and driver names from the data above.
`;

    if (!geminiKey) {
      // Demo mode
      const msg = userMessage.toLowerCase();
      if (msg.includes('worst driver')) return "Hiroshi Tanaka (JP-TK-TRK-003) scores 28/100 — 19 hard brakes, $2,900 fuel waste. Rahul Sharma (IN-MH-TRK-009) scores 31/100 — 17 hard brakes. Both need immediate coaching.";
      if (msg.includes('fuel theft') || msg.includes('losing')) return "Estimated weekly fuel theft: ~$380. Truck 3 Tokyo: 44% variance (78L vs 54L expected), Truck 9 Mumbai: 44% variance (75L vs 52L expected). Monthly loss: ~$1,520.";
      if (msg.includes('compliance')) return "5 compliance issues: Truck 3 & 9 insurance expired. Truck 1 insurance expires TOMORROW. Truck 2 TUV and Truck 5 CTP expire within 7-9 days.";
      if (msg.includes('urgent') || msg.includes('attention')) return "Top 3 urgent: 1) Truck 3 (Tokyo) — expired insurance + breakdown risk 81% + fuel theft. Ground it. 2) Truck 9 (Mumbai) — expired insurance + fuel theft. 3) Truck 1 (SF) — insurance expires tomorrow.";
      if (msg.includes('axora score')) return "Your Axora Score is approximately 74/100. Compliance: 53% (drag down). Driver avg: 71/100. Fuel efficiency: 69%. Maintenance: 80%. Improving compliance documents to green would push score above 80, qualifying you for 11% loan rates.";
      return `Running in demo mode. Set your Gemini API key in Settings for full AI. Your fleet has ${unresolvedAlerts.length} unresolved alerts and ${complianceIssues.length} compliance issues needing attention.`;
    }

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            ...chatHistory.slice(-6).map(h => ({
              role: h.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: h.content }]
            })),
            { role: 'user', parts: [{ text: fleetContext + '\n\nUser question: ' + userMessage }] }
          ],
          generationConfig: { temperature: 0.7, maxOutputTokens: 500 }
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      return data.candidates[0].content.parts[0].text;
    } catch (err: any) {
      return "I encountered an error connecting to the AI core. Please check your API key in Settings. Error: " + err.message;
    }
  };

  const handleSendMessage = async (inputOverride?: string) => {
    const userMsg = inputOverride || chatInput;
    if (!userMsg.trim()) return;
    setChatInput('');
    const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: userMsg, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
    setChatHistory(newHistory);
    setIsTyping(true);
    
    const response = await callGemini(userMsg);
    
    setChatHistory([...newHistory, { role: 'assistant', content: response, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setIsTyping(false);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Fleet Map', icon: Globe },
    { id: 'trucks', label: 'Trucks', icon: TruckIcon },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck },
    { id: 'fuel', label: 'Fuel & Analytics', icon: Droplets },
    { id: 'drivers', label: 'Driver Scores', icon: Users },
    { id: 'mechanics', label: 'Mechanic Marketplace', icon: Wrench },
    { id: 'assistant', label: 'AI Assistant', icon: MessageSquare },
    { id: 'guide', label: 'How To Use', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handlePageChange = (id: string) => {
    setActivePage(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const handleAddTruck = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTruck: Truck = {
      id: formData.get('id') as string,
      nickname: formData.get('nickname') as string,
      driver: formData.get('driver') as string,
      status: 'active',
      lat: 20 + (Math.random() - 0.5) * 40,
      lng: (Math.random() - 0.5) * 80,
      speed: 0,
      fuel: parseInt(formData.get('fuel') as string) || 100,
      kmToday: 0,
      nextService: formData.get('nextService') as string || '2025-12-01',
      lastService: new Date().toISOString().split('T')[0],
      lastLocation: (formData.get('country') as string) + ' - Location pending',
      country: formData.get('country') as string,
    };
    setTrucks([...trucks, newTruck]);
    setCompliance([...compliance, {
      id: Date.now(),
      truckId: newTruck.id,
      type: 'Insurance',
      expiry: newTruck.nextService,
      status: 'ok'
    }]);
    setModal(null);
  };

  const handleRenewCompliance = (id: number) => {
    setCompliance(compliance.map(c => c.id === id ? { ...c, status: 'ok', expiry: '2026-04-24' } : c));
  };

  const handleLogFuel = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newLog: FuelLog = {
      id: Date.now(),
      truckId: formData.get('truckId') as string,
      day: formData.get('day') as string,
      expected: 50, // mock expectation
      actual: parseInt(formData.get('actual') as string) || 0
    };
    setFuelLogs([...fuelLogs, newLog]);
    if (newLog.actual > 70) { // arbitrary anomaly threshold for demo
      setAlerts([{
        id: Date.now(),
        type: 'warning',
        truckId: newLog.truckId,
        message: `High fuel variance detected on ${newLog.day}. Check for leaks or fuel theft.`,
        resolved: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }, ...alerts]);
    }
    setModal(null);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard trucks={trucks} alerts={alerts} fuelLogs={fuelLogs} compliance={compliance} setActivePage={handlePageChange} setModal={setModal} />;
      case 'map': return <FleetMap trucks={trucks} />;
      case 'trucks': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          <SectionHeading title="Fleet Registry" subtitle={`Total of ${trucks.length} vehicles registered.`} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trucks.map(truck => {
              const risk = Math.random() > 0.8 ? 'HIGH' : Math.random() > 0.5 ? 'MEDIUM' : 'LOW';
              return (
                <Card key={truck.id} className="relative group cursor-pointer" onClick={() => setModal({ type: 'truck', data: truck })}>
                  <div className="flex justify-between items-start mb-6">
                    <p className="text-[10px] font-mono text-gold -mt-1">{truck.id}</p>
                    <Badge status={truck.status}>{truck.status.toUpperCase()}</Badge>
                  </div>
                  <h3 className="text-xl display mb-1">{truck.nickname}</h3>
                  <p className="text-xs text-text-secondary font-sans mb-4">Driver: {truck.driver}</p>
                  <p className="text-[11px] text-text-tertiary mb-6 font-sans">
                    {getCountryEmoji(truck.country)} {truck.country}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <div className="flex justify-between text-[10px] uppercase tracking-widest text-text-tertiary mb-1.5">
                        <span>Fuel</span>
                        <span>{truck.fuel}%</span>
                      </div>
                      <div className="h-1 bg-bg-raised rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-1000" 
                          style={{ 
                            width: `${truck.fuel}%`, 
                            backgroundColor: truck.fuel > 60 ? 'var(--status-ok)' : truck.fuel > 30 ? 'var(--status-warn)' : 'var(--status-crit)' 
                          }} 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gold-dim/10">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-0.5">Speed</p>
                      <p className="text-xs text-text-secondary tabular-nums">{truck.speed} km/h</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-0.5">Today</p>
                      <p className="text-xs text-text-secondary tabular-nums">{truck.kmToday} km</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-0.5">Service</p>
                      <p className="text-xs text-text-secondary whitespace-nowrap">{formatDate(truck.nextService)}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-between items-center">
                    <span className={`text-[9px] px-2 py-0.5 border ${risk === 'HIGH' ? 'text-status-crit border-status-crit/20 bg-status-crit/5' : risk === 'MEDIUM' ? 'text-status-warn border-status-warn/20 bg-status-warn/5' : 'text-status-ok border-status-ok/20 bg-status-ok/5'}`}>
                      Risk: {risk}
                    </span>
                    <span className="text-[10px] text-gold hover:underline font-medium">View Details —</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </motion.div>
      );
      case 'compliance': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
          <div className="flex justify-between items-end">
            <SectionHeading title="Compliance Registry" subtitle="Manage vehicle legal documents and safety certifications." />
            <div className="mb-10 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-text-tertiary mb-2">Overall Score</p>
              <div className="text-4xl display text-gold">92%</div>
            </div>
          </div>

          <Card className="p-0 overflow-hidden">
            <table className="w-full text-left font-sans">
              <thead>
                <tr className="border-b border-gold-dim/20 bg-bg-raised/50">
                  <th className="p-6 text-[11px] uppercase tracking-widest font-semibold text-text-tertiary">Truck</th>
                  <th className="p-6 text-[11px] uppercase tracking-widest font-semibold text-text-tertiary">Document Type</th>
                  <th className="p-6 text-[11px] uppercase tracking-widest font-semibold text-text-tertiary">Expiry</th>
                  <th className="p-6 text-[11px] uppercase tracking-widest font-semibold text-text-tertiary">Status</th>
                  <th className="p-6 text-[11px] uppercase tracking-widest font-semibold text-text-tertiary text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {compliance.sort((a,b) => a.status === 'critical' ? -1 : 1).map(record => (
                  <tr key={record.id} className="border-b border-gold-dim/10 hover:bg-bg-raised/20 transition-colors">
                    <td className="p-6 text-xs font-mono text-gold">{record.truckId}</td>
                    <td className="p-6 text-sm text-text-secondary">{record.type}</td>
                    <td className="p-6 text-sm text-text-secondary tabular-nums">{formatDate(record.expiry)}</td>
                    <td className="p-6 text-[11px]">
                      <Badge status={record.status}>{record.status.toUpperCase()}</Badge>
                    </td>
                    <td className="p-6 text-right">
                      <button 
                        onClick={() => handleRenewCompliance(record.id)}
                        className="text-[10px] text-gold hover:underline tracking-widest disabled:opacity-30"
                        disabled={record.status === 'ok'}
                      >
                        {record.status === 'ok' ? 'VALID' : 'RENEW'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </motion.div>
      );
      case 'assistant': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col -m-8 min-h-[calc(100vh-60px)]">
           <div className="flex flex-1 overflow-hidden">
             {/* Chat History Sidebar */}
             <div className="w-1/4 border-r border-gold-dim/10 bg-bg-surface p-6 overflow-y-auto hidden lg:block">
               <h3 className="text-sm uppercase tracking-widest text-text-tertiary mb-6">Recent Discussions</h3>
               <div className="space-y-4">
                 <div className="p-3 bg-bg-raised border border-gold/20 text-xs">
                    <p className="text-text-primary mb-1">Fleet breakdown risk review</p>
                    <p className="text-[10px] text-text-tertiary">Today, 10:42 AM</p>
                 </div>
               </div>
             </div>

             {/* Main Chat Area */}
             <div className="flex-1 flex flex-col bg-bg-base relative">
                <div className="p-6 border-b border-gold-dim/10 flex justify-between items-center bg-bg-surface/50">
                   <div>
                     <h2 className="text-xl display">Axora AI Intelligence</h2>
                     <p className="text-[10px] text-text-tertiary uppercase tracking-widest">Direct link to Gemini 1.5</p>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${geminiKey ? 'bg-status-ok shadow-[0_0_8px_var(--status-ok)]' : 'bg-text-tertiary'}`} />
                      <span className="text-[10px] text-text-secondary uppercase tracking-widest">
                        {geminiKey ? 'AI Active' : 'Demo Mode'}
                      </span>
                   </div>
                </div>

                <div className="flex-1 overflow-y-auto p-10 space-y-8">
                  {chatHistory.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto">
                      <MessageSquare size={48} className="text-gold/20 mb-6" />
                      <h3 className="text-2xl display mb-3">How can I assist your fleet today?</h3>
                      <p className="text-text-secondary text-sm font-sans mb-8 leading-relaxed">
                        I have full access to your live fleet data, compliance documents, and fuel logs. Ask me anything from "Who is my worst driver?" to "Predict breakdown risks for next week."
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {["Highest breakdown risk?", "Fuel theft analysis", "Compliance summary", "Fleet health overview"].map(q => (
                          <button key={q} onClick={() => handleSendMessage(q)} className="px-4 py-2 border border-gold-dim/30 text-text-tertiary rounded-full text-[11px] hover:border-gold hover:text-gold transition-all">{q}</button>
                        ))}
                      </div>
                    </div>
                  )}
                  {chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-6 ${msg.role === 'user' ? 'bg-gold/10 border border-gold/20' : 'bg-bg-raised border border-gold-dim/10'}`}>
                        <p className={`text-sm leading-relaxed ${msg.role === 'assistant' ? 'font-display text-lg whitespace-pre-wrap' : 'font-sans'}`}>
                          {msg.content}
                        </p>
                        <p className="mt-4 text-[9px] uppercase tracking-widest text-text-tertiary">{msg.timestamp}</p>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-bg-raised border border-gold-dim/10 p-4 flex gap-2">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" />
                        <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-8 bg-bg-surface border-t border-gold-dim/10">
                   <div className="max-w-4xl mx-auto flex gap-4">
                     <textarea 
                        className="flex-1 resize-none h-14 bg-bg-raised border-gold-dim/20 rounded-none text-sm p-4 placeholder:text-text-tertiary focus:border-gold outline-none"
                        placeholder="Type your command..."
                        value={chatInput}
                        onChange={e => setChatInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                     />
                     <button 
                        onClick={handleSendMessage}
                        className="bg-gold text-bg-base px-6 h-14 uppercase text-[11px] font-bold tracking-widest transition-transform active:scale-95 disabled:opacity-50"
                        disabled={isTyping}
                     >
                        <Send size={18} />
                     </button>
                   </div>
                </div>
             </div>
           </div>
        </motion.div>
      );
      case 'fuel': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
           <SectionHeading title="Fuel & Analytics" subtitle="Detect fuel theft anomalies and monitor fleet consumption." />
           
           {fuelLogs.filter(f => ((f.actual - f.expected) / f.expected * 100) > 20).length > 0 && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {fuelLogs.filter(f => ((f.actual - f.expected) / f.expected * 100) > 20).map(log => (
                  <div key={log.id} className="bg-status-crit/5 border border-status-crit/20 p-4 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-status-crit" />
                    <p className="text-[10px] text-status-crit font-bold uppercase tracking-wider mb-2">Theft Anomaly Detected</p>
                    <p className="text-sm font-display mb-1">{log.truckId} — {log.day}</p>
                    <p className="text-xs text-text-tertiary">Variance: +{(((log.actual - log.expected)/log.expected)*100).toFixed(0)}%</p>
                  </div>
                ))}
             </div>
           )}

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <Card className="lg:col-span-2 h-[450px] flex flex-col">
               <h3 className="text-lg display mb-6">Fleet-wide Consumption Analysis</h3>
               <div className="flex-1 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={fuelLogs.slice(0, 7)}>
                     <CartesianGrid strokeDasharray="3 3" stroke="var(--bg-raised)" vertical={false} />
                     <XAxis dataKey="day" stroke="var(--text-tertiary)" fontSize={11} axisLine={false} tickLine={false} />
                     <YAxis stroke="var(--text-tertiary)" fontSize={11} axisLine={false} tickLine={false} />
                     <Tooltip contentStyle={{ backgroundColor: 'var(--bg-overlay)', borderColor: 'var(--gold-dim)', borderRadius: 0 }} />
                     <Line type="monotone" dataKey="expected" stroke="var(--gold)" strokeDasharray="5 5" dot={false} strokeWidth={1} />
                     <Line type="monotone" dataKey="actual" stroke="var(--gold)" dot={{ fill: 'var(--gold)', r: 4 }} strokeWidth={2} />
                   </LineChart>
                 </ResponsiveContainer>
               </div>
             </Card>

             <div className="space-y-4">
               {["Total Liters", "Avg. Variance", "Anomaly Count", "Fuel Waste (Est)"].map((label, i) => (
                 <Card key={i} className="p-6 h-[100px] flex flex-col justify-center">
                   <p className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">{label}</p>
                   <p className="text-2xl display text-text-primary tabular-nums">
                     {i === 0 ? "4,280L" : i === 1 ? "+12.4%" : i === 2 ? fuelLogs.filter(f => ((f.actual - f.expected) / f.expected * 100) > 20).length : "$1,520"}
                   </p>
                 </Card>
               ))}
             </div>
           </div>
        </motion.div>
      );
      case 'drivers': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
           <SectionHeading title="Driver Performance" subtitle="Ranking based on safety events, fuel efficiency, and reliability." />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
             {[...drivers].sort((a,b) => b.score - a.score).slice(0, 3).map((d, i) => (
               <Card key={d.id} className={`relative pt-12 ${i === 0 ? 'scale-105 border-gold shadow-[0_0_40px_var(--gold-glow)]' : ''}`}>
                 <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center bg-bg-surface border-2 ${i === 0 ? 'border-gold' : i === 1 ? 'border-text-secondary' : 'border-[#CD7F32]'}`}>
                   <span className="text-2xl display font-bold">{i + 1 === 1 ? '01' : i + 1 === 2 ? '02' : '03'}</span>
                 </div>
                 <h3 className="text-xl display text-center mb-1">{d.name}</h3>
                 <p className="text-xs text-text-tertiary text-center font-mono mb-6 uppercase tracking-widest">{d.truckId}</p>
                 
                 <div className="flex justify-center mb-8">
                   <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="64" cy="64" r="60" fill="transparent" stroke="var(--bg-raised)" strokeWidth="4" />
                        <circle cx="64" cy="64" r="60" fill="transparent" stroke="var(--gold)" strokeWidth="4" strokeDasharray={`${(d.score / 100) * 377} 377`} strokeLinecap="square" />
                      </svg>
                      <span className="absolute text-3xl display text-gold">{d.score}</span>
                   </div>
                 </div>
                 <Badge status={d.score > 75 ? 'ok' : d.score > 50 ? 'warning' : 'critical'} className="w-full justify-center">
                   {d.score > 90 ? 'EXCELLENT' : d.score > 75 ? 'GOOD' : d.score > 50 ? 'AVERAGE' : 'POOR'}
                 </Badge>
               </Card>
             ))}
           </div>

           <Card className="p-0 overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gold-dim/20 bg-bg-raised/50">
                    <th className="p-6 text-[11px] uppercase tracking-widest text-text-tertiary">Rank</th>
                    <th className="p-6 text-[11px] uppercase tracking-widest text-text-tertiary">Driver</th>
                    <th className="p-6 text-[11px] uppercase tracking-widest text-text-tertiary">Truck</th>
                    <th className="p-6 text-[11px] uppercase tracking-widest text-text-tertiary">Safety Score</th>
                    <th className="p-6 text-[11px] uppercase tracking-widest text-text-tertiary">Events</th>
                    <th className="p-6 text-[11px] uppercase tracking-widest text-text-tertiary text-right">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {[...drivers].sort((a,b) => b.score - a.score).map((d, i) => (
                    <tr key={d.id} className="border-b border-gold-dim/10 hover:bg-bg-raised/20">
                      <td className="p-6 text-xs text-text-tertiary tabular-nums">#{i + 1}</td>
                      <td className="p-6 text-sm font-display text-text-primary">{d.name}</td>
                      <td className="p-6 text-xs font-mono text-gold">{d.truckId}</td>
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="flex-1 h-1 bg-bg-raised w-24">
                             <div className="h-full bg-gold" style={{ width: `${d.score}%` }} />
                          </div>
                          <span className="text-xs tabular-nums text-text-secondary">{d.score}</span>
                        </div>
                      </td>
                      <td className="p-6 text-xs text-text-tertiary">
                         HB: {d.hardBrakes} | OS: {d.overspeeding}
                      </td>
                      <td className="p-6 text-right">
                         <span className={`text-lg display ${d.score > 90 ? 'text-status-ok' : d.score > 75 ? 'text-gold' : d.score > 50 ? 'text-status-warn' : 'text-status-crit'}`}>
                           {d.score > 90 ? 'A' : d.score > 75 ? 'B' : d.score > 50 ? 'C' : 'F'}
                         </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </Card>
        </motion.div>
      );
      case 'mechanics': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
           <SectionHeading title="Mechanic Marketplace" subtitle="Verified global service providers for professional fleet maintenance." />
           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
             {MECHANICS.map(m => (
               <Card key={m.id} className="group">
                 <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg display text-text-primary">{m.shop}</h3>
                    <div className="flex items-center text-gold">
                       <Star size={12} fill="currentColor" />
                       <span className="text-[10px] ml-1 font-bold">{m.rating}</span>
                    </div>
                 </div>
                 <p className="text-xs text-text-secondary mb-4">{m.name} — {m.speciality}</p>
                 <div className="flex gap-2 mb-6">
                    <span className="text-[9px] px-2 py-0.5 bg-bg-raised text-text-tertiary uppercase tracking-widest">{getCountryEmoji(m.country)} {m.country}</span>
                    <span className="text-[9px] px-2 py-0.5 bg-bg-raised text-text-tertiary uppercase tracking-widest">{m.distance} km away</span>
                 </div>
                 <div className="flex justify-between items-center pt-4 border-t border-gold-dim/10">
                    <a href={`tel:${m.phone}`} className="text-[10px] text-text-tertiary flex items-center gap-2 hover:text-gold">
                      <Phone size={12} /> {m.phone}
                    </a>
                    <button onClick={() => setModal({ type: 'bookMechanic', data: m })} className="text-[10px] text-gold uppercase tracking-widest font-bold hover:underline">Book Service —</button>
                 </div>
               </Card>
             ))}
           </div>
        </motion.div>
      );
      case 'settings': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-12">
           <SectionHeading title="System Settings" subtitle="Configure AI integration and fleet-wide parameters." />
           
           <Card className="p-10">
              <h3 className="text-lg display text-gold mb-6">Gemini API Integration</h3>
              <p className="text-sm text-text-secondary mb-8 leading-relaxed font-sans">
                To unlock advanced AI features like fuel anomaly prediction and compliance foresight, provide your Google Gemini API key. All processing remains entirely in your browser.
              </p>
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest text-text-tertiary font-bold">API Key</label>
                <div className="flex gap-4">
                  <input 
                    type="password" 
                    placeholder="ENTER YOUR GEMINI KEY" 
                    value={geminiKey}
                    onChange={e => setGeminiKey(e.target.value)}
                    className="flex-1"
                  />
                  <button onClick={() => {/* handle save effectively */}} className="btn-primary w-32">Save</button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${geminiKey ? 'bg-status-ok' : 'bg-status-off'}`} />
                  <span className="text-[10px] text-text-tertiary uppercase tracking-widest">
                    {geminiKey ? 'AI Configuration Active' : 'Running in Demo Mode'}
                  </span>
                </div>
              </div>
           </Card>

           <Card className="p-10">
              <h3 className="text-lg display text-gold mb-6">Fleet Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { label: "Total Trucks", val: trucks.length },
                  { label: "Countries", val: new Set(trucks.map(t => t.country)).size },
                  { label: "Active Mechanics", val: MECHANICS.length },
                  { label: "Bookings Made", val: bookings.length },
                ].map((s, i) => (
                  <div key={i}>
                    <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-1">{s.label}</p>
                    <p className="text-3xl display text-text-primary tabular-nums">{s.val}</p>
                  </div>
                ))}
              </div>
           </Card>
        </motion.div>
      );
      case 'guide': return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
           <div className="text-center max-w-3xl mx-auto mb-16">
             <h1 className="text-5xl display text-text-primary mb-6">Welcome to Axora.</h1>
             <div className="accent-line mx-auto" />
             <p className="text-lg text-text-secondary font-display leading-relaxed">
               Your AI-powered global fleet intelligence platform. Discover how to optimize your supply chain with resilient logistics.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <Card className="p-10">
                <Globe className="text-gold mb-6" size={32} />
                <h3 className="text-xl display mb-4">What Axora Does</h3>
                <ul className="space-y-3 text-sm text-text-secondary font-sans list-disc list-inside">
                  <li>Track trucks live on a world map</li>
                  <li>Detect fuel theft using AI analysis</li>
                  <li>Predict breakdown risks</li>
                  <li>Manage compliance automatically</li>
                </ul>
             </Card>
             <Card className="p-10">
                <Users className="text-gold mb-6" size={32} />
                <h3 className="text-xl display mb-4">Who it's for</h3>
                <ul className="space-y-3 text-sm text-text-secondary font-sans list-disc list-inside">
                  <li>Mid-size fleet owners</li>
                  <li>Logistics optimization teams</li>
                  <li>Operations managers</li>
                  <li>Safety & compliance officers</li>
                </ul>
             </Card>
             <Card className="p-10">
                <Wrench className="text-gold mb-6" size={32} />
                <h3 className="text-xl display mb-4">What you need</h3>
                <ul className="space-y-3 text-sm text-text-secondary font-sans list-disc list-inside">
                  <li>Truck registration IDs</li>
                  <li>Driver assignments</li>
                  <li>Document expiry dates</li>
                  <li>Optional: Gemini API Key</li>
                </ul>
             </Card>
           </div>
        </motion.div>
      );
      default: return <div className="p-20 text-center text-text-tertiary">Page implementation pending...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex selection:bg-gold/30 selection:text-gold-light">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: sidebarOpen ? 220 : 70 }}
        className="h-screen sticky top-0 bg-bg-surface border-r border-gold-dim/20 flex flex-col z-[1001] bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]"
      >
        <div className="p-6 h-[70px] flex items-center gap-4 overflow-hidden">
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center relative">
            <div className="absolute inset-0 border border-gold rotate-45" />
            <span className="text-gold font-bold z-10 text-lg">A</span>
          </div>
          {sidebarOpen && <span className="display text-xl tracking-[0.2em] font-bold text-text-primary">AXORA</span>}
        </div>
        
        <div className="flex-1 overflow-y-auto py-6">
          <div className="px-6 mb-4">
            <div className="accent-line w-8" />
          </div>
          <nav className="space-y-1 px-4">
            {menuItems.slice(0, 8).map((item) => (
              <button
                key={item.id}
                onClick={() => handlePageChange(item.id)}
                className={`w-full flex items-center gap-4 h-11 px-3 transition-all relative group ${
                  activePage === item.id 
                    ? 'text-gold bg-gold/5' 
                    : 'text-text-tertiary hover:text-text-secondary hover:bg-gold-[3%]'
                }`}
              >
                {activePage === item.id && <div className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-gold" />}
                <item.icon size={18} strokeWidth={activePage === item.id ? 2 : 1.5} />
                {sidebarOpen && <span className="text-[13px] font-medium tracking-wide whitespace-nowrap">{item.label}</span>}
              </button>
            ))}
            
            <div className="my-8 h-[1px] bg-gold-dim/10" />

            {menuItems.slice(8).map((item) => (
              <button
                key={item.id}
                onClick={() => handlePageChange(item.id)}
                className={`w-full flex items-center gap-4 h-11 px-3 transition-all relative group ${
                  activePage === item.id 
                    ? 'text-gold bg-gold/5' 
                    : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <item.icon size={18} strokeWidth={activePage === item.id ? 2 : 1.5} />
                {sidebarOpen && <span className="text-[13px] font-medium whitespace-nowrap">{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-gold-dim/10">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center h-10 text-text-tertiary hover:text-gold transition-colors"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
          
          {sidebarOpen && (
            <div className="mt-4 flex items-center gap-3 px-2">
              <div className="w-2 h-2 rounded-full bg-status-ok ring-4 ring-status-ok/10" />
              <span className="text-[10px] uppercase tracking-widest text-text-tertiary font-bold">Global Manager</span>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-[60px] border-b border-gold-dim/20 px-8 flex items-center justify-between sticky top-0 bg-bg-base/80 backdrop-blur-xl z-[1000]">
           <div>
             <h2 className="display text-xl leading-none text-text-primary capitalize">{activePage.replace('-', ' ')}</h2>
             <p className="text-[10px] text-text-tertiary tracking-widest mt-1 uppercase">Axora / {activePage}</p>
           </div>
           
           <div className="flex items-center gap-6">
             <div className="relative cursor-pointer hover:bg-white/5 p-2 transition-colors">
               <Bell size={18} className="text-text-secondary" />
               <div className="absolute top-2 right-2 w-2 h-2 bg-status-crit rounded-full border-2 border-bg-base" />
             </div>
             
             <div className="h-6 w-[1px] bg-gold-dim/20" />
             
             <button 
              onClick={() => setModal({ type: 'addTruck' })}
              className="flex items-center gap-2 group"
             >
               <div className="w-5 h-5 flex items-center justify-center border border-gold text-gold group-hover:bg-gold group-hover:text-bg-base transition-all">
                 <Plus size={12} />
               </div>
               <span className="text-[11px] uppercase tracking-[0.1em] text-text-secondary group-hover:text-gold transition-colors font-bold">Add Truck</span>
             </button>

             <div className="h-6 w-[1px] bg-gold-dim/20" />

             <div className="flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full ${geminiKey ? 'bg-status-ok' : 'bg-text-tertiary'}`} />
                <span className="text-[11px] text-text-secondary font-medium tracking-widest uppercase">Gemini AI</span>
             </div>
           </div>
        </header>

        <div className="p-8 flex-1 overflow-y-auto">
          {renderPage()}
        </div>
      </main>

      {/* Modals */}
      <AnimatePresence>
        {modal && (
          <ModalWrapper 
            isOpen={!!modal} 
            onClose={() => setModal(null)} 
            title={
              modal.type === 'addTruck' ? 'Register New Vehicle' : 
              modal.type === 'truck' ? 'Vehicle Status Report' : 
              modal.type === 'bookMechanic' ? 'Schedule Professional Service' :
              modal.type === 'logFuel' ? 'Report Consumption' :
              'System Modal'
            }
          >
            {modal.type === 'bookMechanic' && modal.data && (
              <form className="space-y-6">
                <div className="p-4 bg-gold/5 border border-gold/10 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-gold uppercase tracking-widest font-bold">Provider</p>
                    <p className="text-lg font-display">{modal.data.shop}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gold uppercase tracking-widest font-bold">Estimated Cost</p>
                    <p className="text-lg font-display text-text-primary">$1,200.00</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Select Vehicle</label>
                  <select>
                    {trucks.map(t => <option key={t.id} value={t.id}>{t.nickname} ({t.id})</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Service Type</label>
                      <select>
                        <option>Full Maintenance</option>
                        <option>Brake Service</option>
                        <option>Engine Diagnostic</option>
                        <option>Tyre Rotation</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Preferred Date</label>
                      <input type="date" />
                   </div>
                </div>
                <button type="button" className="btn-primary w-full py-4" onClick={() => setModal(null)}>Confirm Professional Booking</button>
              </form>
            )}

            {modal.type === 'logFuel' && (
               <form className="space-y-6" onSubmit={handleLogFuel}>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Vehicle</label>
                    <select name="truckId">
                      {trucks.map(t => <option key={t.id} value={t.id}>{t.nickname} ({t.id})</option>)}
                    </select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Day of Week</label>
                      <select name="day">
                        <option>Mon</option>
                        <option>Tue</option>
                        <option>Wed</option>
                        <option>Thu</option>
                        <option>Fri</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Route Type</label>
                      <select name="route">
                        <option>Highway</option>
                        <option>Urban/City</option>
                        <option>Mixed Terrain</option>
                      </select>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Actual Liters</label>
                      <input name="actual" type="number" placeholder="Enter litrage" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Odometer Read</label>
                      <input name="odometer" type="number" placeholder="Current km" />
                    </div>
                 </div>
                 <button type="submit" className="btn-primary w-full py-4 text-shadow-gold">Submit Telemetry Data</button>
               </form>
            )}
            {modal.type === 'addTruck' && (
              <form className="space-y-6" onSubmit={handleAddTruck}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Truck ID</label>
                    <input name="id" placeholder="e.g. US-NY-990" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Nickname</label>
                    <input name="nickname" placeholder="e.g. Iron Horse" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Driver Full Name</label>
                  <input name="driver" placeholder="Primary Operator" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Country</label>
                    <select name="country">
                      {["USA", "Germany", "Japan", "Brazil", "Australia", "UAE", "UK", "India", "Singapore"].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Initial Fuel %</label>
                    <input name="fuel" type="number" defaultValue="100" />
                  </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase text-text-tertiary font-bold tracking-widest">Next Service Date</label>
                   <input name="nextService" type="date" required />
                </div>
                <button type="submit" className="btn-primary w-full mt-4 py-4 text-shadow-gold">Register & Add to Fleet</button>
              </form>
            )}

            {modal.type === 'truck' && modal.data && (
              <div className="space-y-8">
                <div className="flex justify-between border-b border-gold-dim/10 pb-6">
                   <div className="flex gap-10">
                     <div>
                       <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-1">Status</p>
                       <Badge status={modal.data.status}>{modal.data.status.toUpperCase()}</Badge>
                     </div>
                     <div>
                       <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-1">Country</p>
                       <p className="text-sm">{modal.data.country}</p>
                     </div>
                     <div>
                       <p className="text-[9px] uppercase tracking-widest text-text-tertiary mb-1">Last Service</p>
                       <p className="text-sm">{formatDate(modal.data.lastService)}</p>
                     </div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                   <Card className="p-6 bg-bg-raised/30 border-gold-dim/10">
                     <h4 className="text-xs uppercase tracking-widest text-gold mb-6 font-bold">Telematics Data</h4>
                     <div className="space-y-4">
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-text-tertiary">Current Speed</span>
                          <span className="text-text-secondary tabular-nums font-bold">{modal.data.speed} KM/H</span>
                       </div>
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-text-tertiary">KM Driven Today</span>
                          <span className="text-text-secondary tabular-nums font-bold">{modal.data.kmToday} KM</span>
                       </div>
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-text-tertiary">Fuel Economy</span>
                          <span className="text-text-secondary tabular-nums font-bold">2.4 KM/L</span>
                       </div>
                     </div>
                   </Card>

                   <Card className="p-6 bg-bg-raised/30 border-gold-dim/10">
                     <h4 className="text-xs uppercase tracking-widest text-gold mb-6 font-bold">Vitals Check</h4>
                     <div className="space-y-4">
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-text-tertiary">Brakes Status</span>
                          <span className="text-status-ok uppercase tracking-tighter">OPTIMAL</span>
                       </div>
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-text-tertiary">Engine Oil</span>
                          <span className="text-status-warn uppercase tracking-tighter">SERVICE SOON</span>
                       </div>
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-text-tertiary">Tyre Pressure</span>
                          <span className="text-status-ok uppercase tracking-tighter">OPTIMAL</span>
                       </div>
                     </div>
                   </Card>
                </div>

                <div className="flex gap-4">
                  <button className="btn-primary flex-1 py-4">Full Log Export</button>
                  <button className="btn-primary flex-1 py-4">Fleet Tracking</button>
                </div>
              </div>
            )}
          </ModalWrapper>
        )}
      </AnimatePresence>
    </div>
  );
}

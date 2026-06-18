import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import Loading from '../common/Loading';
import { FiAlertCircle, FiSearch, FiMessageSquare, FiChevronRight } from 'react-icons/fi';
import PlanManager from './PlanManager';
import MediaManager from './MediaManager';
import trainerImage from '../../assets/showcase-trainer-coach.png';

const TrainerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      const response = await api.get('/trainer/members');
      setMembers(response.data);
    } catch (error) {
      toast.error('System synchronization failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading size="lg" />;
  }

  const StatCard = ({ title, value, subtext, accentClass }) => (
    <div className={`bg-white/90 border border-white rounded-[2.25rem] p-8 shadow-premium transition-all hover:shadow-luxury hover:-translate-y-1 font-sans group overflow-hidden relative dark:border-slate-700 dark:bg-slate-900/90 ${accentClass}`}>
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-400 via-secondary-400 to-emerald-400" />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em] mb-4">{title}</p>
          <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 tabular-nums">{value}</h3>
          {subtext && <p className="text-xs font-extrabold text-primary-500 dark:text-primary-400 uppercase tracking-[0.1em]">{subtext}</p>}
        </div>
      </div>
    </div>
  );

  const Overview = () => {
    const activeClients = members.filter(m => m.membership?.status === 'active').length;
    const totalEarnings = members.reduce((sum, m) => sum + (m.membership?.amount || 0), 0);
    const atRiskClients = members.filter(m => (m.gamification?.attendanceStreak || 0) === 0 && m.membership?.status === 'active');

    return (
      <div className="space-y-10 animate-fade-in font-sans">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <StatCard
            title="Managed Users"
            value={members.length}
            subtext={`${activeClients} Active Clients`}
            accentClass="bg-gradient-to-br from-white to-primary-50 dark:from-slate-900 dark:to-slate-800"
          />
          <StatCard
            title="Fiscal Revenue"
            value={`$${totalEarnings.toLocaleString()}`}
            subtext="Projected Monthly"
            accentClass="bg-gradient-to-br from-white to-emerald-50 dark:from-slate-900 dark:to-slate-800"
          />
          <StatCard
            title="Client Load"
            value={activeClients}
            subtext="Utilization Rate 84%"
            accentClass="bg-gradient-to-br from-white to-sky-50 dark:from-slate-900 dark:to-slate-800"
          />
          <StatCard
            title="Risk Factor"
            value={atRiskClients.length}
            subtext="Stagnant Activity"
            accentClass="bg-gradient-to-br from-white to-amber-50 dark:from-slate-900 dark:to-slate-800"
          />
        </div>

        {atRiskClients.length > 0 && (
          <div className="bg-amber-50/80 border border-amber-200/60 rounded-3xl p-8 flex items-start gap-6 shadow-premium dark:bg-amber-900/15 dark:border-amber-800/40">
            <div className="p-3 bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 rounded-2xl">
              <FiAlertCircle size={24} />
            </div>
            <div>
              <h4 className="text-lg font-black text-amber-900 dark:text-amber-200 uppercase tracking-tight">Follow-up Suggested</h4>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2 leading-relaxed">
                {atRiskClients.length} active client{atRiskClients.length === 1 ? '' : 's'} have no current streak.
                A quick check-in can help them restart momentum.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: 'plans', title: 'Plan Builder', desc: 'Create and manage membership tiers.', tone: 'from-primary-50 to-white' },
            { id: 'media', title: 'Exercise Library', desc: 'Upload videos and training guides.', tone: 'from-secondary-50 to-white' },
            { id: 'clients', title: 'Client List', desc: 'Review member progress and activity.', tone: 'from-emerald-50 to-white' },
          ].map(action => (
            <button key={action.id} onClick={() => setActiveTab(action.id)} className={`group p-10 bg-gradient-to-br ${action.tone} border border-white rounded-[2.25rem] hover:border-primary-200 transition-all text-left shadow-premium hover:shadow-luxury dark:border-slate-700 dark:hover:border-primary-500/50 dark:from-slate-900 dark:to-slate-800`}>
              <div className="mb-8 h-1.5 w-20 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" />
              <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">{action.title}</h3>
              <p className="text-sm font-semibold text-slate-400 dark:text-slate-400 mt-3 tracking-normal leading-relaxed">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const ClientsTable = () => (
    <div className="bg-white/90 border border-white rounded-3xl shadow-premium overflow-hidden animate-fade-in font-sans dark:border-slate-700 dark:bg-slate-900/90">
      <div className="p-8 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">Active Clients</h3>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em] mt-1">Member progress and membership status</p>
        </div>
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search clients"
            className="pl-12 pr-6 py-3 text-sm font-semibold border border-slate-200 rounded-2xl bg-slate-50 focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-all w-64 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-primary-50/50 dark:bg-slate-800/50 font-sans">
            <tr>
              <th className="px-10 py-6 text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em]">Client</th>
              <th className="px-10 py-6 text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em]">Status</th>
              <th className="px-10 py-6 text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em]">Subscription Tier</th>
              <th className="px-10 py-6 text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em]">Progress</th>
              <th className="px-10 py-6 text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em] text-right">Channel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {members.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-8 py-12 text-center text-slate-400 dark:text-slate-500 font-bold text-sm">No active clients yet.</td>
              </tr>
            ) : (
              members.map((member) => (
                <tr key={member._id} className="group hover:bg-primary-50/40 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/40 dark:to-secondary-900/40 flex items-center justify-center font-black text-primary-600 dark:text-primary-300 text-xs text-sans">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{member.name}</div>
                        <div className="text-xs font-bold text-slate-400 dark:text-slate-400">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="badge bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                      Active
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-[0.08em]">
                      {member.membership?.planType || 'UNASSIGNED'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${(member.gamification?.attendanceStreak || 0) > 0 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-[0.08em]">{member.gamification?.attendanceStreak || 0} Day Streak</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button
                      onClick={() => setSelectedClient(member)}
                      className="p-2 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl"
                    >
                      <FiChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="ambient-dashboard mx-auto max-w-7xl px-4 py-12 font-sans sm:px-6 lg:px-8">
      {/* Header Suite */}
      <div className="relative mb-12 overflow-hidden rounded-[2.5rem] border border-primary-500/25 bg-[#181818] p-8 shadow-luxury sm:p-12">
        <img src={trainerImage} alt="Personal trainer coaching a client" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-65 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/40" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-secondary-400/10 blur-3xl" />
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <div className="mb-8 inline-flex items-center rounded-full border border-primary-500/30 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-primary-200 shadow-sm backdrop-blur">
            Trainer Management Suite
          </div>
          <h1 className="hero-serif text-4xl font-black tracking-tight text-white md:text-7xl">Trainer <span className="text-primary-400">Dashboard.</span></h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold leading-relaxed tracking-normal text-slate-300">Manage clients, memberships, workout media, and progress signals from one polished workspace.</p>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 rounded-[2rem] border border-white/10 bg-white/10 p-2.5 shadow-inner backdrop-blur md:flex md:w-auto md:space-x-3 md:gap-0">
          {[
            { id: 'overview', label: 'Insights' },
            { id: 'clients', label: 'Clients' },
            { id: 'plans', label: 'Plans' },
            { id: 'media', label: 'Media' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center md:justify-start px-4 py-4 md:px-10 md:py-5 rounded-[1.25rem] text-xs md:text-sm font-extrabold tracking-[0.04em] transition-all ${activeTab === tab.id
                ? 'bg-primary-600 text-white shadow-glow'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        </div>
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'clients' && <ClientsTable />}
        {activeTab === 'plans' && <PlanManager />}
        {activeTab === 'media' && <MediaManager />}
      </div>

      {selectedClient && (
        <div className="fixed inset-0 bg-primary-950/40 backdrop-blur-xl flex items-center justify-center p-4 z-50 animate-fade-in font-sans">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-white dark:border-slate-700 max-w-xl w-full p-10 shadow-2xl relative overflow-hidden">

            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center gap-6">
                <div className="h-16 w-16 rounded-3xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-black text-2xl">
                  {selectedClient.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{selectedClient.name}</h2>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-normal">{selectedClient.email}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedClient(null)}
                className="text-slate-300 dark:text-slate-600 hover:text-slate-600 dark:hover:text-white transition-colors text-2xl"
              >
                &times;
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800/30 rounded-3xl">
                <p className="text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em] mb-3">Live Streak</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{selectedClient.gamification?.attendanceStreak || 0} <span className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase">Days</span></p>
              </div>
              <div className="p-6 bg-secondary-50 dark:bg-secondary-900/20 border border-secondary-100 dark:border-secondary-800/30 rounded-3xl">
                <p className="text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-[0.12em] mb-3">Access Level</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{selectedClient.gamification?.level || 1}</p>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={async () => {
                  const note = window.prompt("Send direct message to client", "Your training update is ready.");
                  if (!note) return;

                  try {
                    await api.post('/trainer/message', {
                      userId: selectedClient._id,
                      message: note
                    });
                    toast.success("Message sent successfully");
                  } catch (err) {
                    toast.error("Message could not be sent");
                  }
                }}
                className="w-full py-5 text-sm font-extrabold bg-primary-600 text-white rounded-2xl hover:bg-primary-700 transition-all tracking-[0.04em] flex items-center justify-center gap-3"
              >
                <FiMessageSquare /> Send Message
              </button>

              <button
                onClick={() => setSelectedClient(null)}
                className="w-full py-5 text-xs font-black uppercase text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerDashboard;

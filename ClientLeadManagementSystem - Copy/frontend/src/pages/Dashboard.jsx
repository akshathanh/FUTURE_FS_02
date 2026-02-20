import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
    Users,
    UserCheck,
    TrendingUp,
    Clock,
    Search,
    Plus,
    MoreVertical,
    LogOut,
    ChevronRight,
    Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const [leads, setLeads] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const { logout, user } = useAuth();

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/leads');
            setLeads(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filteredLeads = leads.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = [
        { title: 'Total Leads', value: leads.length, icon: Users, color: 'text-primary' },
        { title: 'New Leads', value: leads.filter(l => l.status === 'New').length, icon: Clock, color: 'text-warning' },
        { title: 'Closed Leads', value: leads.filter(l => l.status === 'Closed').length, icon: UserCheck, color: 'text-success' },
        { title: 'Conversion Rate', value: `${leads.length ? Math.round((leads.filter(l => l.status === 'Closed').length / leads.length) * 100) : 0}%`, icon: TrendingUp, color: 'text-blue-400' },
    ];

    return (
        <div className="min-h-screen p-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-bold">Dashboard</h1>
                    <p className="text-text-muted mt-1">Manage your business leads effortlessly</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="font-semibold">{user?.username}</p>
                        <p className="text-xs text-text-muted capitalize">{user?.role}</p>
                    </div>
                    <button onClick={logout} className="btn btn-outline p-3 rounded-full">
                        <LogOut size={20} className="text-danger" />
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass card flex items-center justify-between"
                    >
                        <div>
                            <p className="text-sm text-text-muted font-medium mb-1">{stat.title}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                        </div>
                        <div className={`p-3 rounded-xl bg-slate-800/50 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Leads Section */}
            <div className="glass rounded-[32px] overflow-hidden">
                <div className="p-6 border-b border-glass-border flex flex-col md:flex-row justify-between items-center gap-4">
                    <h3 className="text-xl font-bold">Recent Leads</h3>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input
                                type="text"
                                placeholder="Search leads..."
                                className="pl-10 text-sm h-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="btn btn-outline p-2 h-10 w-10 flex items-center justify-center">
                            <Filter size={18} />
                        </button>
                        <button className="btn btn-primary h-10 px-4">
                            <Plus size={18} />
                            <span className="hidden sm:inline">Add Lead</span>
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-text-muted text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Lead Info</th>
                                <th className="px-6 py-4 font-semibold">Source</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-glass-border">
                            <AnimatePresence>
                                {filteredLeads.map((lead, i) => (
                                    <motion.tr
                                        key={lead._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="group hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-sm font-bold">
                                                    {lead.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-semibold">{lead.name}</p>
                                                    <p className="text-xs text-text-muted">{lead.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium">{lead.source}</td>
                                        <td className="px-6 py-4">
                                            <span className={`badge badge-${lead.status.toLowerCase().replace(' ', '-')}`}>
                                                {lead.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-text-muted">
                                            {new Date(lead.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-text-muted hover:text-white p-2">
                                                <MoreVertical size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                    {filteredLeads.length === 0 && !loading && (
                        <div className="p-20 text-center">
                            <p className="text-text-muted text-lg">No leads found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

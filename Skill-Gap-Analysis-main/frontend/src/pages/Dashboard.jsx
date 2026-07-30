import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Clock, TrendingUp, Award } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/analyze/history');
                setHistory(res.data);
            } catch (error) {
                console.error('Failed to fetch history', error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div className="min-h-screen bg-darker pb-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
                {/* Welcome Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">Welcome back, {user?.name.split(' ')[0]}</h1>
                        <p className="text-gray-400 mt-2">Ready to shape your career path today?</p>
                    </div>
                    <Link to="/analyze" className="btn-primary flex items-center gap-2">
                        <Plus className="h-5 w-5" /> New Analysis
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="glass-card p-6 rounded-xl border border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-blue-500/20 text-blue-500">
                                <Clock className="h-6 w-6" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">{history.length}</div>
                                <div className="text-sm text-gray-400">Total Analyses</div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl border border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-purple-500/20 text-purple-500">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">{history.length > 0 ? history[0].confidenceScore : 0}%</div>
                                <div className="text-sm text-gray-400">Latest Confidence</div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl border border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-green-500/20 text-green-500">
                                <Award className="h-6 w-6" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">{history.length > 0 ? history[0].predictedRole : 'N/A'}</div>
                                <div className="text-sm text-gray-400">Top Role Match</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <h2 className="text-xl font-bold mb-6">Recent Analyses</h2>
                {loading ? (
                    <div className="text-center py-20 text-gray-400">Loading history...</div>
                ) : history.length === 0 ? (
                    <div className="text-center py-20 glass-card rounded-2xl border border-white/5">
                        <p className="text-gray-400 mb-4">No analysis history found.</p>
                        <Link to="/analyze" className="text-blue-500 hover:underline">Start your first analysis</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {history.map((item) => (
                            <div key={item._id} className="glass-card p-6 rounded-xl border border-white/5 hover:border-white/20 transition-all">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-bold text-lg text-white">{item.predictedRole}</h3>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${item.confidenceScore > 80 ? 'bg-green-500/20 text-green-400' :
                                            item.confidenceScore > 50 ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                        }`}>
                                        {item.confidenceScore}% Match
                                    </span>
                                </div>
                                <p className="text-gray-400 text-sm mb-4">
                                    Missing: {item.missingSkills.slice(0, 3).join(', ')}...
                                </p>
                                <div className="text-xs text-gray-500">
                                    {new Date(item.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;

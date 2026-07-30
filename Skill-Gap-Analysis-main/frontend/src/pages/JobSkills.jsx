import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Search, Briefcase, ChevronRight } from 'lucide-react';

const JobSkills = () => {
    const [roles, setRoles] = useState([]);
    const [selectedRole, setSelectedRole] = useState('');
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const res = await api.get('/skills');
                setRoles(Object.keys(res.data));
            } catch (err) {
                console.error('Failed to fetch roles', err);
                setError('Failed to load available job roles.');
            }
        };
        fetchRoles();
    }, []);

    const fetchSkills = async (role) => {
        if (!role) return;
        setLoading(true);
        setError(null);
        try {
            const res = await api.get(`/skills/${encodeURIComponent(role)}`);
            setSkills(res.data.skills);
            setSelectedRole(res.data.role);
        } catch (err) {
            console.error('Failed to fetch skills', err);
            setError('Failed to fetch skills for this role.');
            setSkills([]);
        } finally {
            setLoading(false);
        }
    };

    const handleRoleSelect = (role) => {
        setSearchTerm(''); // Clear search on select
        fetchSkills(role);
    };

    const filteredRoles = roles.filter(role =>
        role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-darker">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 pt-32 pb-20">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold mb-4">Role Requirements Explorer</h1>
                    <p className="text-gray-400">Discover the exact skills needed for your dream tech or business role.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar / Search */}
                    <div className="md:col-span-1 border border-white/10 rounded-2xl bg-dark/50 overflow-hidden glass-card flex flex-col max-h-[600px]">
                        <div className="p-4 border-b border-white/10">
                            <div className="relative">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                                <input
                                    type="text"
                                    placeholder="Search roles..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-darker/50 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                        <div className="overflow-y-auto p-2">
                            {filteredRoles.length > 0 ? (
                                filteredRoles.map((role) => (
                                    <button
                                        key={role}
                                        onClick={() => handleRoleSelect(role)}
                                        className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between text-sm transition-colors mb-1 ${selectedRole === role
                                                ? 'bg-blue-500/20 text-blue-400 font-medium'
                                                : 'text-gray-300 hover:bg-white/5'
                                            }`}
                                    >
                                        <span className="truncate pr-2">{role}</span>
                                        {selectedRole === role && <ChevronRight className="h-4 w-4" />}
                                    </button>
                                ))
                            ) : (
                                <p className="text-center text-sm text-gray-500 mt-4">No roles found.</p>
                            )}
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="md:col-span-2 glass-card p-8 rounded-2xl border border-white/5 min-h-[400px]">
                        {loading ? (
                            <div className="flex items-center justify-center h-full">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center h-full text-red-400 text-center">
                                <p>{error}</p>
                            </div>
                        ) : selectedRole ? (
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-blue-500/20 text-blue-500 rounded-lg">
                                        <Briefcase className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold">{selectedRole}</h2>
                                        <p className="text-sm text-gray-400">{skills.length} required skills identified</p>
                                    </div>
                                </div>

                                <div className="bg-dark/30 rounded-xl p-6 border border-white/5">
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-sm text-gray-300 transition-colors"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 text-center px-4">
                                <Briefcase className="h-12 w-12 mb-4 opacity-50" />
                                <p>Select a job role from the list to view its required skills profile.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobSkills;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Briefcase, ExternalLink, MapPin, DollarSign, Clock } from 'lucide-react';

const LiveJobsSection = ({ role, onJobsLoaded }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchJobs = async () => {
            if (!role) return;
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const res = await axios.get(`http://localhost:5000/api/jobs/live?role=${encodeURIComponent(role)}`, config);
                const loadedJobs = res.data.jobs || [];
                setJobs(loadedJobs);
                if (onJobsLoaded) onJobsLoaded(loadedJobs);
            } catch (err) {
                console.error("Failed to fetch jobs", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, [role]);

    if (!role) return null;

    return (
        <div className="space-y-6 mt-12 w-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Briefcase className="h-8 w-8 text-green-500" />
                    <h2 className="text-3xl font-bold">Companies Hiring Now</h2>
                </div>
                <div className="text-sm font-medium text-gray-400 bg-white/5 py-1 px-3 rounded-full border border-white/10">
                    Live Data
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(n => (
                        <div key={n} className="h-48 bg-white/5 animate-pulse rounded-2xl border border-white/5"></div>
                    ))}
                </div>
            ) : error ? (
                <div className="text-center p-8 glass-card border border-red-500/20 text-red-400 rounded-2xl">
                    <p>Failed to connect to job marketplace.</p>
                </div>
            ) : jobs.length === 0 ? (
                <div className="text-center p-8 glass-card border border-white/5 text-gray-400 rounded-2xl">
                    <p>No live remote jobs found for {role} right now. Keep leveling up your skills!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job, idx) => (
                        <div key={idx} className="glass-card flex flex-col justify-between p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    {job.companyLogo ? (
                                        <img src={job.companyLogo} alt={job.company} className="h-10 w-10 rounded object-contain bg-white" />
                                    ) : (
                                        <div className="h-10 w-10 rounded bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xl font-bold">
                                            {job.company.charAt(0)}
                                        </div>
                                    )}
                                    <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300 whitespace-nowrap">{job.source}</span>
                                </div>
                                <h3 className="font-bold text-lg mb-1 leading-tight">{job.title}</h3>
                                <p className="text-sm text-blue-400 font-medium mb-4">{job.company}</p>
                                
                                <div className="space-y-2 text-sm text-gray-400 mb-6">
                                    <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {job.location}</div>
                                    <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> {job.type}</div>
                                    <div className="flex items-center gap-2"><DollarSign className="h-4 w-4" /> {job.salary}</div>
                                </div>
                            </div>
                            
                            <a href={job.applyLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors font-medium text-sm text-white">
                                Apply Now <ExternalLink className="h-4 w-4" />
                            </a>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LiveJobsSection;

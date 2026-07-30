import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Briefcase, CheckCircle2, XCircle, Building2, ExternalLink, Loader2, User as UserIcon, Mail, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import axios from 'axios';

const ResumeAnalyzer = () => {
    const { user } = useAuth();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
            setError('');
        }
    };

    const handleAnalyze = async () => {
        if (!file) {
            setError('Please upload a resume first.');
            return;
        }

        setLoading(true);
        setError('');
        setResult(null);

        const formData = new FormData();
        formData.append('resume', file);

        try {
            // Adjust port to match backend
            const response = await axios.post('http://localhost:5000/api/resume/analyze', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to analyze resume. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Circular Progress component for ATS Score
    const CircularProgress = ({ value }) => {
        const radius = 60;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (value / 100) * circumference;

        // Color gradient based on score
        const strokeColor = value >= 75 ? '#22c55e' : value >= 40 ? '#eab308' : '#ef4444';

        return (
            <div className="relative flex items-center justify-center">
                <svg className="transform -rotate-90 w-40 h-40">
                    <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="10"
                        fill="transparent"
                        className="text-gray-700"
                    />
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx="80"
                        cy="80"
                        r={radius}
                        stroke={strokeColor}
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray={circumference}
                        className="drop-shadow-[0_0_10px_rgba(34,197,94,0.3)]"
                        style={{ strokeLinecap: 'round' }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                        {value}%
                    </span>
                    <span className="text-sm text-gray-400">ATS Match</span>
                </div>
            </div>
        );
    };

    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                            Smart <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Resume Parser</span>
                        </h1>
                        <p className="text-xl text-gray-400">
                            Upload your resume, discover your ATS score, and find the companies hiring for your skillset.
                        </p>
                    </motion.div>

                    {!result && (
                        <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-xl">
                            <div className="flex flex-col items-center border-2 border-dashed border-gray-500 rounded-xl p-12 bg-black/20 hover:bg-black/40 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    accept=".pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={handleFileChange}
                                />
                                <UploadCloud className="w-16 h-16 text-blue-400 mb-4" />
                                <h3 className="text-xl font-semibold mb-2">
                                    {file ? file.name : "Drag & Drop your Resume (PDF)"}
                                </h3>
                                <p className="text-gray-400 text-center text-sm">
                                    Supported format: PDF up to 5MB.
                                </p>
                            </div>

                            {error && (
                                <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-center">
                                    {error}
                                </div>
                            )}

                            <button
                                onClick={handleAnalyze}
                                disabled={loading || !file}
                                className="w-full mt-6 py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                        Analyzing Resume...
                                    </>
                                ) : (
                                    'Analyze Resume'
                                )}
                            </button>
                        </div>
                    )}

                    {result && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-xl"
                        >
                            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
                                <div>
                                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 flex items-center">
                                        <Briefcase className="mr-3 text-blue-400" />
                                        Best Role Match: {result.predictedRole}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => { setResult(null); setFile(null); }}
                                    className="text-gray-400 hover:text-white underline text-sm transition-colors"
                                >
                                    Upload another resume
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                                <div className="col-span-1 flex flex-col items-center justify-center p-6 bg-black/20 rounded-xl border border-white/5">
                                    <h3 className="text-lg font-semibold mb-6 flex items-center">
                                        <FileText className="mr-2 text-purple-400" />
                                        Resume ATS Score
                                    </h3>
                                    <CircularProgress value={result.atsScore} />
                                    <p className="mt-4 text-center text-sm text-gray-400">
                                        Based on how well your skills match industry standards for a {result.predictedRole}.
                                    </p>
                                </div>

                                <div className="col-span-2 space-y-6">
                                    {result.userInfo && (
                                        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-6 rounded-xl border border-blue-500/30">
                                            <h3 className="text-lg font-semibold mb-4 text-blue-300 flex items-center">
                                                <UserIcon className="mr-2" /> Applicant Summary
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="flex items-center text-gray-300">
                                                    <UserIcon className="w-5 h-5 mr-3 text-gray-500" />
                                                    <span className="font-medium">{result.userInfo.name}</span>
                                                </div>
                                                <div className="flex items-center text-gray-300">
                                                    <Mail className="w-5 h-5 mr-3 text-gray-500" />
                                                    <span>{result.userInfo.email}</span>
                                                </div>
                                                <div className="flex items-center text-gray-300">
                                                    <Phone className="w-5 h-5 mr-3 text-gray-500" />
                                                    <span>{result.userInfo.phone}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-black/20 p-6 rounded-xl border border-white/5">
                                        <h3 className="text-lg font-semibold mb-4 text-green-400 flex items-center">
                                            <CheckCircle2 className="mr-2" /> Skills Found
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {result.extractedSkills.map((skill, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-300 rounded-full text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-black/20 p-6 rounded-xl border border-white/5">
                                        <h3 className="text-lg font-semibold mb-4 text-red-400 flex items-center">
                                            <XCircle className="mr-2" /> Missing Skills to Learn
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {result.missingSkills.length > 0 ? result.missingSkills.map((skill, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-300 rounded-full text-sm">
                                                    {skill}
                                                </span>
                                            )) : (
                                                <span className="text-gray-400 text-sm">No critical skills missing. Excellent!</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recommended Jobs Section */}
                            <div className="border-t border-white/10 pt-8 mt-8">
                                <h3 className="text-2xl font-bold mb-6 flex items-center text-white">
                                    <Building2 className="mr-3 text-blue-400" />
                                    Active Jobs Hiring {result.predictedRole}s
                                </h3>

                                {result.jobsAvailable && result.recommendedJobs && result.recommendedJobs.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {result.recommendedJobs.map((job, index) => (
                                            <motion.div
                                                key={index}
                                                whileHover={{ scale: 1.02, y: -5 }}
                                                className="bg-gradient-to-b from-white/10 to-transparent p-6 rounded-xl border border-white/10 hover:border-blue-500/50 transition-all flex flex-col justify-between"
                                            >
                                                <div className="mb-4">
                                                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                                                        <Building2 className="text-blue-400" />
                                                    </div>
                                                    <h4 className="text-xl font-bold mb-1">{job.company}</h4>
                                                    <p className="text-sm text-gray-400 font-medium">{job.role} - {job.location}</p>
                                                </div>
                                                <button
                                                    onClick={() => window.open(job.url, '_blank')}
                                                    className="w-full py-2 px-4 rounded-lg bg-green-600 hover:bg-green-500 focus:ring focus:ring-green-400/50 flex justify-center items-center font-medium transition-colors"
                                                >
                                                    Apply Now <ExternalLink className="w-4 h-4 ml-2" />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="w-full bg-red-900/10 border border-red-500/20 rounded-xl p-8 text-center mt-6">
                                        <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                            <Briefcase className="w-8 h-8 text-red-400" />
                                        </div>
                                        <h4 className="text-xl font-semibold text-red-300 mb-2">No Jobs Currently Available</h4>
                                        <p className="text-gray-400 max-w-lg mx-auto">
                                            Unfortunately, our database could not find any active job listings matching your role as a <span className="text-white font-medium">{result.predictedRole}</span> right now. Please check back later or review your skills to improve your match index.
                                        </p>
                                    </div>
                                )}
                            </div>

                        </motion.div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ResumeAnalyzer;

import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckCircle, XCircle, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import ReportTemplate from '../components/ReportTemplate';
import SimulationSection from '../components/SimulationSection';
import LiveJobsSection from '../components/LiveJobsSection';
const Results = () => {
    const { state } = useLocation();
    const result = state?.result;
    const [liveJobs, setLiveJobs] = useState([]);

    if (!result) {
        return (
            <div className="min-h-screen bg-darker flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">No results found</h2>
                    <Link to="/analyze" className="text-blue-500 hover:underline">Start a new analysis</Link>
                </div>
            </div>
        );
    }

    const data = [
        { name: 'Match', value: result.confidenceScore },
        { name: 'Gap', value: 100 - result.confidenceScore },
    ];

    const handleDownload = () => {
        const input = document.getElementById('pdf-report-template');
        if (!input) return;

        html2canvas(input, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#F3F4F6', // matching ReportTemplate background
        }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Career-Report-${result.predictedRole.replace(/\\s+/g, '-')}.pdf`);
        }).catch((err) => {
            console.error('Error generating PDF', err);
        });
    };

    const COLORS = ['#3B82F6', '#1E293B'];

    return (
        <div className="min-h-screen bg-darker pb-20">
            <Navbar />

            {/* Hidden Report Template for PDF Export */}
            <div style={{ position: 'absolute', top: '-10000px', left: '-10000px' }}>
                <ReportTemplate result={result} jobs={liveJobs} />
            </div>

            <div className="max-w-7xl mx-auto px-4 pt-32 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 rounded-xl bg-[#0F172A]"
                >
                    {/* Main Result Card */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -z-10" />

                            <h2 className="text-gray-400 uppercase tracking-wider text-sm font-semibold mb-2">Top Career Match</h2>
                            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">{result.predictedRole}</h1>

                            <div className="flex flex-wrap gap-4">
                                <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10 text-sm">
                                    Confidence Score: <span className="text-blue-400 font-bold">{result.confidenceScore}%</span>
                                </div>
                                <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10 text-sm">
                                    Missing Skills: <span className="text-purple-400 font-bold">{result.missingSkills.length}</span>
                                </div>
                            </div>
                        </div>

                        {/* Skills Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="glass-card p-6 rounded-2xl border border-white/5">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <XCircle className="h-5 w-5 text-red-500" /> Missing Skills
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.missingSkills.map((skill, idx) => (
                                        <span key={idx} className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm border border-red-500/20">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="glass-card p-6 rounded-2xl border border-white/5">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <CheckCircle className="h-5 w-5 text-green-500" /> Recommended Actions
                                </h3>
                                <div className="space-y-4">
                                    {result.recommendedSkills.map((skill, idx) => (
                                        <div key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                                            <div className="h-2 w-2 rounded-full bg-blue-500" />
                                            Learn <span className="font-bold text-white">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Feature 1 & 2 integration */}
                        <SimulationSection result={result} />
                        <LiveJobsSection role={result.predictedRole} onJobsLoaded={setLiveJobs} />

                        <div className="flex justify-center mt-12 mb-8">
                            <button onClick={handleDownload} className="flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors font-bold text-white shadow-lg shadow-blue-500/20">
                                <Download className="h-5 w-5" /> Download Professional Report
                            </button>
                        </div>
                    </div>

                    {/* Sidebar Charts */}
                    <div className="space-y-8">
                        <div className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                            <h3 className="text-xl font-bold mb-4">Fit Analysis</h3>
                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={data}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {data.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="text-center mt-[-20px]">
                                <div className="text-3xl font-bold">{result.confidenceScore}%</div>
                                <div className="text-xs text-gray-500">Match Rate</div>
                            </div>
                        </div>

                        <div className="glass-card p-6 rounded-2xl border border-white/5">
                            <h3 className="font-bold mb-4">Why this role?</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                Based on your skill set, the AI has identified <strong>{result.predictedRole}</strong> as the high-probability match.
                                You have strong key indicators but improving the missing skills will increase your eligibility by estimated 24%.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Results;

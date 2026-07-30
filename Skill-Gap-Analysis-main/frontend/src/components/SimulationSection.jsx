import React from 'react';
import { motion } from 'framer-motion';
import { Network, TrendingUp, Compass, Target } from 'lucide-react';

const SimulationSection = ({ result }) => {
    if (!result || !result.simulationResults) return null;

    const { simulationResults, careerTimeline, comparisonPaths, aiInsight } = result;

    return (
        <div className="space-y-8 mt-12 w-full">
            <div className="flex items-center gap-3 mb-6">
                <Network className="h-8 w-8 text-blue-500" />
                <h2 className="text-3xl font-bold">AI Career Digital Twin Simulation</h2>
            </div>
            
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2"><Target className="h-5 w-5 text-blue-400" /> AI Insight</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{aiInsight}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Simulation Impact */}
                <div className="glass-card p-6 rounded-2xl border border-white/5">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><TrendingUp className="h-5 w-5 text-green-400" /> Skill Impact Simulation</h3>
                    <div className="space-y-4">
                        {simulationResults.slice(0, 3).map((sim, idx) => (
                            <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/10">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-bold text-white">Learn {sim.skillLearned}</span>
                                    <span className="text-green-400 font-bold bg-green-400/10 px-3 py-1 rounded-full text-sm">{sim.scoreImprovement} Boost</span>
                                </div>
                                <p className="text-sm text-gray-400 mb-2">{sim.impact}</p>
                                <div className="w-full bg-gray-800 rounded-full h-2">
                                    <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${sim.newScore}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Career Timeline */}
                <div className="glass-card p-6 rounded-2xl border border-white/5">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Compass className="h-5 w-5 text-purple-400" /> Progression Timeline</h3>
                    <div className="relative border-l-2 border-white/10 ml-3 space-y-6">
                        {careerTimeline.map((item, idx) => (
                            <div key={idx} className="relative pl-6">
                                <div className="absolute w-4 h-4 bg-purple-500 rounded-full -left-[9px] top-1 border-4 border-darker"></div>
                                <h4 className="font-bold text-white">Month {item.month}: {item.milestone}</h4>
                                <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Comparison Paths */}
            {comparisonPaths && comparisonPaths.length > 0 && (
                <div className="glass-card p-6 rounded-2xl border border-white/5">
                     <h3 className="text-xl font-bold mb-6">Learning Path Comparison</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {comparisonPaths.map((path, idx) => (
                            <div key={idx} className="bg-white/5 p-5 rounded-xl border border-white/10 relative overflow-hidden">
                                <div className={`absolute top-0 right-0 w-32 h-32 ${idx === 0 ? 'bg-blue-500/10' : 'bg-purple-500/10'} blur-[40px] rounded-full -z-10`} />
                                <h4 className="font-bold text-lg text-white mb-2">{path.pathName}</h4>
                                <p className="text-sm text-gray-300 mb-3">{path.direction}</p>
                                <div className="space-y-1 text-sm bg-black/20 p-3 rounded text-gray-400">
                                    <p><strong>Goal Role:</strong> <span className="text-white">{path.resultingRole}</span></p>
                                    <p><strong>Timeframe:</strong> <span className="text-white">{path.estimatedReadiness}</span></p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            )}
        </div>
    );
};

export default SimulationSection;

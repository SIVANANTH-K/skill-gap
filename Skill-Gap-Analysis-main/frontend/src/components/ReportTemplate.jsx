import React from 'react';

const ReportTemplate = ({ result, jobs }) => {
    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const { simulationResults, careerTimeline, aiInsight } = result;
    const safeJobs = jobs || [];

    return (
        <div id="pdf-report-template" style={{ width: '800px', backgroundColor: '#F3F4F6', padding: '40px', fontFamily: 'Arial, sans-serif', color: '#000' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ fontSize: '42px', fontWeight: '900', color: '#000', margin: 0, letterSpacing: '-1px' }}>CAREER ANALYSIS REPORT</h1>
            </div>

            {/* Header Info Block */}
            <div style={{ border: '1px solid #000', backgroundColor: '#FFF', marginBottom: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid #000', padding: '15px' }}>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>APP NAME:</span> Skill Gap Analyzer
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>REPORT DATE:</span> {today}
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: '15px' }}>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>PREDICTED ROLE:</span> {result.predictedRole}
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>CONFIDENCE SCORE:</span> {result.confidenceScore}%
                    </div>
                </div>
            </div>

            {/* Executive Summary */}
            <div style={{ marginBottom: '20px' }}>
                <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                    EXECUTIVE SUMMARY
                </div>
                <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '20px' }}>
                    <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                        <li style={{ marginBottom: '8px' }}>This report outlines the skill gap analysis for the predicted role of <strong>{result.predictedRole}</strong>.</li>
                        <li style={{ marginBottom: '8px' }}>The goal is to provide a structured path for upskilling by identifying missing competencies and delivering actionable recommendations based on market data.</li>
                        <li>The candidate has achieved a Match Rate of <strong>{result.confidenceScore}%</strong>, indicating strong foundational skills with targeted growth areas.</li>
                    </ul>
                </div>
            </div>

            {/* Split Sections */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                    <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                        MISSING SKILLS
                    </div>
                    <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '20px', minHeight: '150px' }}>
                        <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                            {result.missingSkills.length > 0 ? (
                                result.missingSkills.map((skill, idx) => (
                                    <li key={idx} style={{ marginBottom: '4px' }}><strong>{skill}</strong>: Needs improvement.</li>
                                ))
                            ) : (
                                <li>No major missing skills identified for this role!</li>
                            )}
                        </ul>
                    </div>
                </div>

                <div>
                    <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                        RECOMMENDED ACTIONS
                    </div>
                    <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '20px', minHeight: '150px' }}>
                        <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                            {result.recommendedSkills.length > 0 ? (
                                result.recommendedSkills.map((skill, idx) => (
                                    <li key={idx} style={{ marginBottom: '4px' }}>Acquire certification or project experience in <strong>{skill}</strong>.</li>
                                ))
                            ) : (
                                <li>Continue maintaining current expertise!</li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Conclusion */}
            <div style={{ marginBottom: '20px' }}>
                <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                    CONCLUSION
                </div>
                <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '20px' }}>
                    <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                        <li>The "Skill Gap Analysis" tool effectively generated a tailored report. By pursuing development of the missing skills, the candidate will become highly eligible for their targeted job market.</li>
                    </ul>
                </div>
            </div>
            
            {/* Status grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                 <div>
                    <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                        NOTES
                    </div>
                    <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '20px', minHeight: '80px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                             <div style={{ width: '15px', height: '15px', border: '1px solid #000', marginRight: '10px' }}></div> Review Training Materials
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                             <div style={{ width: '15px', height: '15px', border: '1px solid #000', marginRight: '10px' }}></div> Update Resume
                        </div>
                    </div>
                 </div>
                 
                 <div>
                    <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                        STATUS
                    </div>
                    <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '20px', minHeight: '80px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                             <div style={{ width: '15px', height: '15px', backgroundColor: '#000', marginRight: '10px' }}></div> Completed Analysis
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                        </div>
                    </div>
                 </div>
            </div>
            
            {/* AI Career Simulation */}
            {simulationResults && simulationResults.length > 0 && (
                <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                                DIGITAL TWIN SIMULATION
                            </div>
                            <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '15px', minHeight: '120px' }}>
                                <p style={{ fontSize: '14px', marginBottom: '10px', fontStyle: 'italic' }}>{aiInsight}</p>
                                <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.4', fontSize: '14px' }}>
                                    {simulationResults.slice(0, 2).map((sim, i) => (
                                        <li key={i}><strong>{sim.skillLearned}</strong> → {sim.scoreImprovement} Boost towards {sim.newRole}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div>
                            <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                                CAREER TIMELINE PROJECTION
                            </div>
                            <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '15px', minHeight: '120px' }}>
                                <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.4', fontSize: '14px' }}>
                                    {careerTimeline && careerTimeline.slice(0,3).map((item, i) => (
                                        <li key={i}><strong>Month {item.month}</strong>: {item.milestone}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Live Jobs Section */}
            {safeJobs.length > 0 && (
                <div style={{ marginBottom: '20px' }}>
                    <div style={{ backgroundColor: '#000', color: '#FFF', padding: '10px 15px', fontWeight: 'bold', display: 'inline-block' }}>
                        LIVE HIRING OPPORTUNITIES
                    </div>
                    <div style={{ border: '1px solid #000', backgroundColor: '#FFF', padding: '15px' }}>
                        <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#555' }}>*The following real positions are actively hiring for your predicted role.</p>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #000' }}>
                                    <th style={{ padding: '8px 4px' }}>Company</th>
                                    <th style={{ padding: '8px 4px' }}>Role</th>
                                    <th style={{ padding: '8px 4px' }}>Location</th>
                                    <th style={{ padding: '8px 4px' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {safeJobs.slice(0, 4).map((job, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid #ccc' }}>
                                        <td style={{ padding: '8px 4px', fontWeight: 'bold' }}>{job.company}</td>
                                        <td style={{ padding: '8px 4px' }}>{job.title}</td>
                                        <td style={{ padding: '8px 4px' }}>{job.location}</td>
                                        <td style={{ padding: '8px 4px' }}><a href={job.applyLink} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'none', fontWeight: 'bold' }}>Apply / View</a></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ReportTemplate;

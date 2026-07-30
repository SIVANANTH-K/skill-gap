import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { ArrowRight, Code } from 'lucide-react';

const SkillInput = () => {
    const [skills, setSkills] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Split by comma and clean
        const skillList = skills.split(',').map(s => s.trim()).filter(s => s);

        if (skillList.length === 0) {
            alert('Please enter at least one skill');
            setLoading(false);
            return;
        }

        try {
            const res = await api.post('/analyze', { skills: skillList });
            // Navigate to results with state
            navigate('/results', { state: { result: res.data } });
        } catch (error) {
            console.error('Analysis failed', error);
            alert('Analysis failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-darker">
            <Navbar />

            <div className="max-w-3xl mx-auto px-4 pt-32 pb-20">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold mb-4">Deep Skill Analysis</h1>
                    <p className="text-gray-400">Enter your technical skills below to get AI-powered career insights.</p>
                </div>

                <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl border border-white/5 space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-4">
                            Your Skills (comma separated)
                        </label>
                        <div className="relative">
                            <Code className="absolute top-4 left-4 h-5 w-5 text-gray-500" />
                            <textarea
                                className="w-full h-40 px-12 py-4 rounded-xl bg-dark/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder-gray-600 text-white resize-none"
                                placeholder="e.g., Python, React, JavaScript, AWS, Docker..."
                                value={skills}
                                onChange={(e) => setSkills(e.target.value)}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            Tip: Be specific. Instead of "Coding", search for "Python" or "Java".
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 rounded-xl flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>Analyzing...</>
                        ) : (
                            <>Analyze Profile <ArrowRight className="h-5 w-5" /></>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SkillInput;

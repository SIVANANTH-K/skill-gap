import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { ArrowRight, Brain, Target, TrendingUp } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-darker overflow-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] -z-10" />

                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                            Unlock Your <span className="gradient-text">Career Potential</span> with AI
                        </h1>
                        <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto">
                            Analyze your skill set against real-time market data. Discover gaps, get personalized learning paths, and land your dream job.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/register" className="btn-primary flex items-center gap-2">
                                Start Analysis <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link to="/login" className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all">
                                Existing User
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-dark/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Brain className="h-8 w-8 text-blue-500" />}
                            title="AI-Powered Analysis"
                            description="Our advanced ML algorithms compare your profile against millions of job descriptions."
                        />
                        <FeatureCard
                            icon={<Target className="h-8 w-8 text-purple-500" />}
                            title="Precise Skill Gaps"
                            description="Identify exactly what you're missing for your target role and how to bridge the gap."
                        />
                        <FeatureCard
                            icon={<TrendingUp className="h-8 w-8 text-green-500" />}
                            title="Career Growth"
                            description="Get personalized recommendations to fast-track your promotion or career pivot."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-8 rounded-2xl glass-card border border-white/5"
    >
        <div className="bg-white/5 p-3 rounded-lg w-fit mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
);

export default LandingPage;

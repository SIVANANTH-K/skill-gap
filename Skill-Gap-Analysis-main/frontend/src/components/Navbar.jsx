import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, BrainCircuit } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed w-full z-50 bg-darker/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <BrainCircuit className="h-8 w-8 text-blue-500" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                            SkillSync.AI
                        </span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                                    Dashboard
                                </Link>
                                <Link to="/resume-analyzer" className="text-gray-300 hover:text-white transition-colors">
                                    Resume Analyzer
                                </Link>
                                <Link to="/job-skills" className="text-gray-300 hover:text-white transition-colors">
                                    Role Requirements
                                </Link>
                                <div className="flex items-center space-x-2 pl-4 border-l border-white/10">
                                    <span className="text-sm text-gray-400 hidden sm:block">{user.name}</span>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-medium transition-all"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

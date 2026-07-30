import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SkillInput from './pages/SkillInput';
import Results from './pages/Results';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import JobSkills from './pages/JobSkills';
import { useAuth } from './context/AuthContext';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div>Loading...</div>;
    return user ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <div className="min-h-screen bg-darker text-white">
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/analyze"
                    element={
                        <PrivateRoute>
                            <SkillInput />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/results"
                    element={
                        <PrivateRoute>
                            <Results />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/resume-analyzer"
                    element={
                        <PrivateRoute>
                            <ResumeAnalyzer />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/job-skills"
                    element={
                        <PrivateRoute>
                            <JobSkills />
                        </PrivateRoute>
                    }
                />
            </Routes>
        </div>
    );
}

export default App;

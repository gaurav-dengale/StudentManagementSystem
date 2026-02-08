import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KeyRound, Shield, Eye, EyeOff } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate loading for better UX
        setTimeout(() => {
            const success = login(username, password);
            if (success) {
                navigate('/dashboard');
            }
            setLoading(false);
        }, 800);
    };

    return (
        <div className="login-container">
            <Toaster position="top-right" />
            <div className="login-card glass">
                <div className="login-header">
                    <div className="shield-icon-container">
                        <Shield size={40} className="shield-icon" />
                    </div>
                    <h2>Admin Login</h2>
                    <p>Please sign in to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                            className="glass-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                required
                                className="glass-input password-input"
                            />
                            <button
                                type="button"
                                className="show-password-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <div className="hint-text">Use: admin / admin123</div>
                    </div>

                    <button
                        type="submit"
                        className={`btn-primary login-btn ${loading ? 'loading' : ''}`}
                        disabled={loading}
                    >
                        {loading ? <span className="loader"></span> : (
                            <>
                                Login <KeyRound size={18} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;

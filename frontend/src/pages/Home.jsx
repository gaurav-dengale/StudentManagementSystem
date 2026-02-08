import { ArrowRight, Users, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>
                        Manage Your Students <br />
                        <span className="highlight">Wait Less, Do More</span>
                    </h1>
                    <p className="hero-subtitle">
                        A modern, intuitive, and lightning-fast student management system
                        designed for the future of education.
                    </p>
                    <div className="hero-actions">
                        <Link to="/dashboard" className="btn-primary-lg">
                            Get Started <ArrowRight size={20} />
                        </Link>
                        <Link to="/about" className="btn-secondary-lg">
                            Learn More
                        </Link>
                    </div>
                </div>
                <div className="hero-image">
                    {/* Placeholder for a cool dashboard illustration or 3D element */}
                    <div className="hero-card glass">
                        <div className="card-header">
                            <div className="dot red"></div>
                            <div className="dot yellow"></div>
                            <div className="dot green"></div>
                        </div>
                        <div className="card-body">
                            <div className="skeleton-row"></div>
                            <div className="skeleton-row short"></div>
                            <div className="chart-mockup">
                                <div className="bar" style={{ height: '40%' }}></div>
                                <div className="bar" style={{ height: '70%' }}></div>
                                <div className="bar" style={{ height: '50%' }}></div>
                                <div className="bar" style={{ height: '85%' }}></div>
                                <div className="bar" style={{ height: '60%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="feature-card glass">
                    <div className="feature-icon"><Users size={32} /></div>
                    <h3>Student Tracking</h3>
                    <p>Keep track of all student data in one centralized, secure location.</p>
                </div>
                <div className="feature-card glass">
                    <div className="feature-icon"><Zap size={32} /></div>
                    <h3>Lightning Fast</h3>
                    <p>Built with modern technologies for instant data retrieval and updates.</p>
                </div>
                <div className="feature-card glass">
                    <div className="feature-icon"><ShieldCheck size={32} /></div>
                    <h3>Secure & Reliable</h3>
                    <p>Enterprise-grade security to ensure your data is always safe.</p>
                </div>
            </section>
        </div>
    );
}

export default Home;

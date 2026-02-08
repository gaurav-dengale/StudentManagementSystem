import { Github, Twitter, Linkedin, Building2, Code2, Users2 } from "lucide-react";

function About() {
    return (
        <div className="page-container glass">
            <div className="about-header">
                <h1>About EduManage</h1>
                <p className="subtitle">Revolutionizing Education Management</p>
            </div>

            <div className="about-content">
                <div className="mission-section">
                    <h2>Our Mission</h2>
                    <p>
                        We believe that managing student data shouldn't be a tedious task.
                        Our mission is to empower educators and administrators with a simple,
                        powerful, and beautiful platform that saves time and improves
                        productivity.
                    </p>
                </div>

                <div className="team-section">
                    <h2>Meet the Team</h2>
                    <div className="team-grid">
                        <div className="team-member glass">
                            <div className="avatar">
                                <Users2 size={48} />
                            </div>
                            <h3>Team Lead</h3>
                            <p>Full Stack Wizard</p>
                        </div>
                        <div className="team-member glass">
                            <div className="avatar">
                                <Code2 size={48} />
                            </div>
                            <h3>Frontend Dev</h3>
                            <p>UI/UX Enthusiast</p>
                        </div>
                        <div className="team-member glass">
                            <div className="avatar">
                                <Building2 size={48} />
                            </div>
                            <h3>Backend Eng</h3>
                            <p>System Architect</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;

function Footer() {
    return (
        <footer className="footer glass">
            <div className="footer-content">
                <div className="footer-logo">
                    <h3>EduManage</h3>
                    <p>&copy; {new Date().getFullYear()} EduManage. All rights reserved.</p>
                </div>
                <div className="footer-links">
                    <h4>Connect</h4>
                    <a href="#">Twitter</a>
                    <a href="#">GitHub</a>
                    <a href="#">LinkedIn</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

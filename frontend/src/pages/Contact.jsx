import { Mail, MapPin, Phone } from "lucide-react";

function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent! (Mock)");
    };

    return (
        <div className="page-container contact-page">
            <div className="contact-grid">
                <div className="contact-info glass">
                    <h2>Get in Touch</h2>
                    <p>We'd love to hear from you. Fill out the form or reach out directly.</p>

                    <div className="info-item">
                        <Mail className="contact-icon" />
                        <span>setup@edumanage.com</span>
                    </div>
                    <div className="info-item">
                        <Phone className="contact-icon" />
                        <span>+1 (234) 567-890</span>
                    </div>
                    <div className="info-item">
                        <MapPin className="contact-icon" />
                        <span>123 Tech Avenue, Silicon Valley, CA</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="contact-form glass">
                    <h2>Send a Message</h2>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="your@email.com" required />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea placeholder="How can we help?" rows="4" required></textarea>
                    </div>
                    <button type="submit" className="btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    );
}

export default Contact;

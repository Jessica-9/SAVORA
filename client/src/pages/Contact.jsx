
import { useState } from "react";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccess("");
        setError("");
        setLoading(true);

        try {
            const res = await fetch("https://savora-jessica-9.vercel.app/api/contact/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setSuccess("Message sent successfully!");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });
        }
        catch (err) {
            setError(err.message || "Failed to send message");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            <h2 className="contact-title">Contact Us</h2>

            <p className="contact-description">
                We would love to Hear from you!
            </p>

            <p className="contact-info">
                Address: Coimbatore, Tamil Nadu
            </p>

            <p className="contact-info">contact@savora.com</p>
            <p className="contact-info">Phone: +91 9876543210</p>
            <p className="contact-info">
                Opening Hours: 9:00 AM - 10:00 PM
            </p>

            {success && (
                <p className="success-message">{success}</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                    }
                />

                <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                    }
                />

                <input
                    type="text"
                    placeholder="Enter your subject"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                    }
                />

                <textarea
                    placeholder="Enter your message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                    }
                />

                <button
                    className="contact-btn"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Send Message"}
                </button>
            </form>
        </div>
    );
}

export default Contact;

import React, { useRef, useState } from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import logo from '../../assets/images/logoWhite.webp';
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { GrFacebookOption } from "react-icons/gr";
import { RiArrowRightFill } from "react-icons/ri";
import ReCAPTCHA from 'react-google-recaptcha';
import toast, { Toaster } from 'react-hot-toast';

const ContactForm = () => {
    const recaptchaRef = useRef();
    const [captchaToken, setCaptchaToken] = useState(null);
    const [status, setStatus] = useState('');
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        message: ""
    });
    const handleInput = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };
    const onCaptchaChange = (token) => {
        setCaptchaToken(token);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!captchaToken) {
            toast.error("Please verify you are not a robot.");
            return;
        }

        setStatus('Sending...');

        try {
            const response = await fetch('https://deneha.com/deneha_mailer/enquiry.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, token: captchaToken })
            });

            const result = await response.json();

            if (result.success) {
                toast.success("Message Sent Successfully!", {
                    duration: 4000,
                    position: 'top-center',
                    style: {
                        background: '#fff',
                        color: '#666',
                        padding: '16px',
                        borderRadius: '4px',
                        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                        borderBottom: '4px solid #00c853',
                        fontSize: '15px',
                        fontWeight: '400',
                        minWidth: '250px',
                    },
                    iconTheme: {
                        primary: '#00c853',
                        secondary: '#fff',
                    },
                });
                // Fixed: reset keys must match state definition exactly
                setFormData({ firstname: '', lastname: '', email: '', phone: '', message: '' });
                recaptchaRef.current.reset();
                setCaptchaToken(null);
                setStatus('');
            } else {
                toast.error(result.message);
                setStatus('');
            }
        } catch (error) {
            console.error("Submission error:", error);
            toast.error("Failed to connect to the server. Make sure your backend is running.");
            setStatus('');
        }
    };

    return (
        <section className="contactForm">
            <Toaster position="top-right" reverseOrder={false} />
            <div className="container">
                <div className="contactFormMain">
                    <div className="contactFormCol1">
                        <div className="footerSocialStrip">
                            <div className="footerSocialStripBox">
                                <div className="footerLogo">
                                    <img src={logo} alt="" />
                                </div>
                                <h3>Your trusted experts in the Frozen field</h3>
                                {/* <div className="footerSocialLinks">
                                    <a href=""><FaInstagram /></a>
                                    <a href=""><GrFacebookOption /></a>
                                    <a href=""><FaYoutube /></a>
                                    <a href=""><FaLinkedinIn /></a>
                                </div> */}
                            </div>
                        </div>
                    </div>
                    <div className="contactFormCol2">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Get in touch</h3>
                        </div>
                        <h2 className='title'>Fill out the form below to get in touch with us.</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="formGroup">
                                <label htmlFor="name">First Name</label>
                                <input type="text" id="firstname" value={formData.firstname} onChange={handleInput} required />
                            </div>
                            <div className="formGroup">
                                <label htmlFor="name">Last Name</label>
                                <input type="text" id="lastname" value={formData.lastname} onChange={handleInput} required />
                            </div>
                            <div className="formGroup">
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" value={formData.email} onChange={handleInput} required />
                            </div>
                            <div className="formGroup">
                                <label htmlFor="phone">Phone</label>
                                <input type="number" className='numbers' id="phone" value={formData.phone} onChange={handleInput} required />
                            </div>
                            <div className="formGroupTextarea">
                                <label htmlFor="message">Message</label>
                                <textarea name="" cols="30" rows="10" id="message" value={formData.message} onChange={handleInput} required></textarea>
                            </div>
                            <div className="captchaContainer" style={{ width: '100%' }}>
                                <ReCAPTCHA
                                    //  sitekey="6Lcg4UQsAAAAAP3JLRPK6gs1tCvi5s6sGioDqlaL"
                                    sitekey="6LePs1MsAAAAAOyu3fYPOqxaYDEDf47hYN_lUT9l"
                                    onChange={onCaptchaChange}
                                    ref={recaptchaRef}
                                />
                            </div>
                            <div className="formBtnArea">
                                <button className='primaryBtn' type="submit" disabled={status === 'Sending...'}>
                                    <div className="textBtn">{status || 'Send Message'}</div>
                                    <div className="iconBtn"><RiArrowRightFill /></div>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;

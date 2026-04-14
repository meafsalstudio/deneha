import React, { useRef, useState } from 'react';
import serviceImg1 from '../../assets/images/service/img5.webp';
import serviceImg2 from '../../assets/images/service/img2.webp';
import serviceImg3 from '../../assets/images/service/img3.webp';
import serviceImg4 from '../../assets/images/service/img4.webp';
import { TfiClose } from "react-icons/tfi";
import { FaCircleCheck } from "react-icons/fa6";
import { RiArrowRightFill } from "react-icons/ri";
import ReCAPTCHA from 'react-google-recaptcha';
import toast, { Toaster } from 'react-hot-toast';

const ServiceList = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedService, setSelectedService] = useState("");

    const handleEnquireClick = (serviceName) => {
        setSelectedService(serviceName);
        setIsPopupOpen(true);
        document.body.style.overflow = "hidden";
    };

    const closePopup = () => {
        setIsPopupOpen(false);
        setSelectedService("");
        document.body.style.overflow = "inherit";
    };
    const recaptchaRef = useRef();
    const [captchaToken, setCaptchaToken] = useState(null);
    const [status, setStatus] = useState('');

    const [formData, setFormData] = useState({
        name: "",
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
            alert("Please verify you are not a robot.");
            return;
        }

        setStatus('Sending...');

        try {
            const response = await fetch('https://deneha.com/deneha_mailer/service_enquiry.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // Sending form data + the service prop + the captcha token
                body: JSON.stringify({ ...formData, service: selectedService, token: captchaToken })
            });

            const result = await response.json();

            if (result.success) {
                closePopup();
                toast.success("Message Sent Successfully!");
                setFormData({ name: '', email: '', phone: '', message: '' });
                recaptchaRef.current.reset();
                setCaptchaToken(null);
                setStatus('');
            } else {
                toast.error(result.message);
                setStatus('');
            }
        } catch (error) {
            console.error("Submission error:", error);
            toast.error("Failed to connect to the server.");
            setStatus('');
        }
    };
    return (
        <>
            <Toaster position="top-center" />
            <div className={`equiryFormPopup ${isPopupOpen ? 'equiryFormPopupActive' : ''}`}>
                <div className="equiryFormPopupBox">
                    <div className="equiryFormPopupBoxClose" onClick={closePopup}><TfiClose /></div>
                    <h2>Let’s Discuss Your Problem Today</h2>
                    <p>We ’ll get back within a day.</p>
                    <form onSubmit={handleSubmit}>
                        <div className="formGroup">
                            <label htmlFor="name" >Name</label>
                            <input type="text" id="name" value={formData.name} onChange={handleInput} />
                        </div>
                        <div className="formGroup">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" value={formData.email} onChange={handleInput} />
                        </div>
                        <div className="formGroup">
                            <label htmlFor="phone">Phone</label>
                            <input type="number" className='numbers' id="phone" value={formData.phone} onChange={handleInput} required />
                        </div>
                        <div className="formGroup">
                            <label htmlFor="service">Service</label>
                            <input type="text" value={selectedService} readOnly />
                        </div>
                        <div className="formGroupTextarea">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" cols="30" rows="10" value={formData.message} onChange={handleInput} required></textarea>
                        </div>
                        <div className="captchaContainer" style={{ marginBottom: '15px' }}>
                            <ReCAPTCHA
                                sitekey="6LePs1MsAAAAAOyu3fYPOqxaYDEDf47hYN_lUT9l"
                                onChange={onCaptchaChange}
                                ref={recaptchaRef}
                            />
                        </div>
                        <div className="formBtnArea">
                            <button type="submit" className='primaryBtn' disabled={status === 'Sending...'}>
                                <div className="textBtn">{status || 'Send Message'}</div>
                                <div className="iconBtn"><RiArrowRightFill /></div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <section className="serviceList">
                <div className="container">
                    <div className="serviceListMianSevices">
                        <div className="serviceListMianSevicesBox">
                            <div className="serviceListMianSevicesBoxThumbnail">
                                <img src={serviceImg1} alt="" />
                            </div>
                            <div className="serviceListMianSevicesBoxDetails">
                                <h3 className='title'>Cold Storage Services</h3>
                                <p className="desc">State-of-the-art temperature-controlled facilities with multi-zone capabilities</p>
                                <ul>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Temperature-controlled storage</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Multi-zone cold rooms</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Dairy, FMCG, Ice Creams, Frozen Foods, Agriculture and Perishables</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Power backup & real-time monitoring</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Hygiene & quality standards</p>
                                    </li>
                                </ul>
                                <div className="enquireBtn primaryBtn" onClick={() => handleEnquireClick("Cold Storage facility")}>
                                    <div className="textBtn">Enquire Now</div>
                                    <div className="iconBtn"><RiArrowRightFill /></div>
                                </div>
                            </div>
                        </div>
                        <div className="serviceListMianSevicesBox">
                            <div className="serviceListMianSevicesBoxDetails">
                                <h3 className='title'>Transportation</h3>
                                <p className="desc">GPS-enabled reefer fleet ensuring temperature integrity throughout transit</p>
                                <ul>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Reefer trucks</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Insulated vehicles</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>GPS-enabled fleet</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Scheduled & emergency delivery</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Inter-district & inter-state movement</p>
                                    </li>
                                </ul>
                                <div className="enquireBtn primaryBtn" onClick={() => handleEnquireClick("Transportation")}>
                                    <div className="textBtn">Enquire Now</div>
                                    <div className="iconBtn"><RiArrowRightFill /></div>
                                </div>
                            </div>
                            <div className="serviceListMianSevicesBoxThumbnail">
                                <img src={serviceImg2} alt="" />
                            </div>
                        </div>
                        <div className="serviceListMianSevicesBox">
                            <div className="serviceListMianSevicesBoxThumbnail">
                                <img src={serviceImg3} alt="" />
                            </div>
                            <div className="serviceListMianSevicesBoxDetails">
                                <h3 className='title'>C&F / Distribution</h3>
                                <p className="desc">Complete carrying & forwarding solutions for principals and distributors</p>
                                <ul>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Principal onboarding</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Stock receiving & dispatch</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Dealer / distributor management</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Billing & statutory documentation</p>
                                    </li>
                                    <li>
                                        <div className="icon"><FaCircleCheck /></div>
                                        <p>Market coverage & reporting support</p>
                                    </li>
                                </ul>
                                <div className="enquireBtn primaryBtn" onClick={() => handleEnquireClick("C&F / Distribution")}>
                                    <div className="textBtn">Enquire Now</div>
                                    <div className="iconBtn"><RiArrowRightFill /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

        </>
    );
};

export default ServiceList;

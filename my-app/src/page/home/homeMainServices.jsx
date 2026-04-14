import React, { useState } from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import service1 from '../../assets/images/service/img1.webp';
import service2 from '../../assets/images/service/img2.webp';
import service3 from '../../assets/images/service/img3.webp';
import { RiArrowRightFill } from "react-icons/ri";
import { PiSealCheckLight } from "react-icons/pi";
import { TfiClose } from "react-icons/tfi";

const HomeMainServices = () => {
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
    return (
        <>

            <div className={`equiryFormPopup ${isPopupOpen ? 'equiryFormPopupActive' : ''}`}>
                <div className="equiryFormPopupBox">
                    <div className="equiryFormPopupBoxClose" onClick={closePopup}><TfiClose /></div>
                    <h2>Let’s Discuss Your Problem Today</h2>
                    <p>We ’ll get back within a day.</p>
                    <form action="">
                        <div className="formGroup">
                            <label htmlFor="name">Name</label>
                            <input type="text" />
                        </div>
                        <div className="formGroup">
                            <label htmlFor="email">Email</label>
                            <input type="email" />
                        </div>
                        <div className="formGroup">
                            <label htmlFor="phone">Phone</label>
                            <input type="number" className='numbers' />
                        </div>
                        <div className="formGroup">
                            <label htmlFor="service">Service</label>
                            <input type="text" value={selectedService} readOnly />
                        </div>
                        <div className="formGroupTextarea">
                            <label htmlFor="message">Message</label>
                            <textarea name="" id="" cols="30" rows="10"></textarea>
                        </div>
                        <div className="formBtnArea">
                            <button type="submit" className='primaryBtn'>
                                <div className="textBtn">Send Message</div>
                                <div className="iconBtn"><RiArrowRightFill /></div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <section className="homeMainServices">
                <div className="container">
                    <div className="homeMainServicesMain">
                        <div className="homeMainServicesCol1">
                            <div className="titleTag">
                                <div className="icon"><LiaSnowflakeSolid /></div>
                                <h3>Our Services</h3>
                            </div>
                            <h2 className='title'>Integrated Cold Chain Services</h2>
                            <p className="desc">Comprehensive cold storage, transportation, and C&F services ensuring compliant handling, efficient distribution, and reliable supply chain performance.</p>
                            <a href="/services" className='primaryBtn'>
                                <div className="textBtn">Explore More</div>
                                <div className="iconBtn"><RiArrowRightFill /></div>
                            </a>
                        </div>
                        <div className="homeMainServicesCol2">
                            <div className="homeMainServicesBox">
                                <div className="homeMainServicesBoxThumbnail">
                                    <img src={service1} alt="" />
                                </div>
                                <div className="homeMainServicesBoxDetails">
                                    <h4>Cold Storage Services</h4>
                                    <p>State-of-the-art temperature-controlled facilities with multi-zone capabilities</p>
                                    <div className="homeMainServicesBoxDetailsContent">
                                        <ul>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Temperature range: -25°C to +25°C</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>1,000 MT capacity across facilities</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>24/7 monitoring & power backup</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>FSSAI & ISO certified</p>
                                            </li>
                                        </ul>
                                        <div className='primaryBtn' onClick={() => handleEnquireClick("Cold Storage Services")}>
                                            <div className="textBtn">Contact Now</div>
                                            <div className="iconBtn"><RiArrowRightFill /></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="homeMainServicesBox">
                                <div className="homeMainServicesBoxThumbnail">
                                    <img src={service2} alt="" />
                                </div>
                                <div className="homeMainServicesBoxDetails">
                                    <h4>Transportation & Logistics</h4>
                                    <p>GPS-enabled reefer fleet ensuring temperature integrity throughout transit</p>
                                    <div className="homeMainServicesBoxDetailsContent">
                                        <ul>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>15+ reefer trucks & insulated vehicles</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Real-time temperature tracking</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Inter-state & scheduled deliveries</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Emergency logistics support</p>
                                            </li>
                                        </ul>
                                        <div className='primaryBtn' onClick={() => handleEnquireClick("Transportation & Logistics")}>
                                            <div className="textBtn">Contact Now</div>
                                            <div className="iconBtn"><RiArrowRightFill /></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="homeMainServicesBox">
                                <div className="homeMainServicesBoxThumbnail">
                                    <img src={service3} alt="" />
                                </div>
                                <div className="homeMainServicesBoxDetails">
                                    <h4>C&F Distribution</h4>
                                    <p>Complete carrying & forwarding solutions for principals and distributors</p>
                                    <div className="homeMainServicesBoxDetailsContent">
                                        <ul>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Principal onboarding & management</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Stock reconciliation & dispatch</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Dealer network management</p>
                                            </li>
                                            <li>
                                                <div className="icon"><PiSealCheckLight /></div>
                                                <p>Statutory compliance & reporting</p>
                                            </li>
                                        </ul>
                                        <div className='primaryBtn' onClick={() => handleEnquireClick("C&F Distribution")}>
                                            <div className="textBtn">Contact Now</div>
                                            <div className="iconBtn"><RiArrowRightFill /></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
};

export default HomeMainServices;

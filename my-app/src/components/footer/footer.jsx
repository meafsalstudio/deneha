import React from 'react';
import logo from '../../assets/images/logo.webp';
import { FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { GrFacebookOption } from "react-icons/gr";
import { IoHeart } from "react-icons/io5";
import { Link } from 'react-router-dom';
import esightLogo from '../../assets/images/esight-logo-white.png';

const Footer = () => {

    return (
        <footer>
            <div className="container">
                <div className="footerMain">
                    <div className="footerCol">
                        <div className="footerColDetailsList">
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
                            <div className="footerLinksSection">
                                <div className="footerLinksSectionBox">
                                    <h4>Quick Links</h4>
                                    <ul>
                                        <li><Link to="/">Home</Link></li>
                                        <li><Link to="/about">About</Link></li>
                                        <li><Link to="/services">Services</Link></li>
                                        <li><Link to="/infrastructure" >Infrastructure</Link></li>
                                        <li><Link to="/partners" >Partners</Link></li>
                                        <li><Link to="/contact">Contact</Link></li>
                                    </ul>
                                    <h4 style={{ marginTop: "30px" }}>Phone</h4>
                                    <ul>
                                        <li><a href="tel:+919962233693" className='numbers'>+91 996 2233 693</a></li>
                                    </ul>
                                    <h4 style={{ marginTop: "30px" }}>Email</h4>
                                    <ul>
                                        <li><a href="mailto:hello@deneha.com">hello@deneha.com</a></li>
                                    </ul>
                                </div>
                                <div className="footerLinksSectionBox">
                                    <h4>Head Office</h4>
                                    <ul>
                                        <li><p><b>Deneha Enterprises</b><br />2/230A, "Nazareth", Alungal Junction,<br />Eloor North, Ernakulam <br />PIN: 683501</p></li>
                                        {/* </ul>
                                    <h4 style={{ marginTop: "30px" }}>Telephone</h4>
                                    <ul> */}
                                        {/* <li><a href="tel:04842988829" className='numbers'>0484 2988829,</a> <a href="tel:04842988869" style={{ marginLeft: "10px" }} className='numbers'>0484 2988869</a></li> */}
                                    </ul>
                                    <h4 style={{ marginTop: "30px" }}>Branch Office</h4>
                                    <ul>
                                        <li><p><b>Deneha Enterprises</b><br /># 22/395<br />Eloor - Kunnumpuram Road, <br />Manjummel, Kochi, Kerala 683501</p></li>
                                        {/* <li>
                                            <a href="tel:04843132672">0484 3132672</a>
                                        </li> */}
                                    </ul>
                                    <h4 style={{ marginTop: "30px" }}>Tamil Nadu</h4>
                                    <ul>
                                        <li><p>Deneha Enterprises <br />129/1A, Annachi Complex,<br />Palakkad Main Road, Navakkarai PO, <br />Coimbatore, Tamil Nadu - 641105</p></li>
                                        <li>
                                            <a href="tel:+917025337139">+91 702 5337 139</a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footerDesclaimer">
                    <h3>Disclaimer</h3>
                    <p>Pictures are for graphic representation and may not be actuals. The images shown in websites, or catalogs are for illustration purposes only and may not be an exact depiction of the final service.</p>
                </div>
            </div>
            <div className="footerStrip">
                <div className="container">
                    <div className="footerStripMain">
                        <div className="footerStripCol">
                            <p>© 2026 Deneha Enterprises. All rights reserved.</p>
                        </div>
                        <div className="footerStripCol">
                            <p>Designed with</p> <IoHeart />  <a href="https://esightsolutions.com/" target='_blank'><img src={esightLogo} alt="" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

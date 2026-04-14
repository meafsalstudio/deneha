import React, { useState } from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import logo1 from '../../assets/images/certificates/img1.png';
import logo2 from '../../assets/images/certificates/img2.png';
import logo3 from '../../assets/images/certificates/img3.png';
import logo4 from '../../assets/images/certificates/img4.png';
import logo5 from '../../assets/images/certificates/img5.webp';
import logo6 from '../../assets/images/certificates/img6.webp';

const HomeCertifications = () => {
    return (
        <>

            <section className="homeCertifications">
                <div className="homeCertificationsBg"></div>
                <div className="container">
                    <div className="homeCertificationsHead">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Certifications & Compliance</h3>
                        </div>
                        <h2 className='title'>Committed to highest quality and safety standards</h2>
                    </div>
                    <div className="homeCertificationsMain">
                        <div className="homeCertificationsBox">
                            <div className="icon"><img src={logo1} alt="" /></div>
                            <h4>FSSAI</h4>
                            <p>Food Safety & Standards Authority of India</p>
                        </div>
                        <div className="homeCertificationsBox">
                            <div className="icon"><img src={logo2} alt="" /></div>
                            <h4>ISO 9001:2015</h4>
                            <p>Quality Management System</p>
                        </div>
                        <div className="homeCertificationsBox">
                            <div className="icon"><img src={logo3} alt="" /></div>
                            <h4>ISO 22000</h4>
                            <p>Food Safety Management</p>
                        </div>
                        <div className="homeCertificationsBox">
                            <div className="icon"><img src={logo4} alt="" /></div>
                            <h4>GST Registered</h4>
                            <p>Goods & Services Tax Compliance</p>
                        </div>
                        <div className="homeCertificationsBox">
                            <div className="icon"><img src={logo5} alt="" /></div>
                            <h4>Trade License</h4>
                            <p>Authorized logistics operations</p>
                        </div>
                        <div className="homeCertificationsBox">
                            <div className="icon"><img src={logo6} alt="" /></div>
                            <h4>Cold Chain Compliance</h4>
                            <p>Industry standard adherence</p>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
};

export default HomeCertifications;

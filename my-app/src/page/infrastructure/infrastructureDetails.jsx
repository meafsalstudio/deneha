import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import infrastructureDetail1 from '../../assets/images/infrastructureDetail1.webp';
import infrastructureDetail2 from '../../assets/images/infrastructureDetail2.webp';
import infrastructureDetail3 from '../../assets/images/infrastructureDetail3.webp';

const InfrastructureDetails = () => {
    return (
        <section className="infrastructureDetails">
            <div className="container">
                <div className="infrastructureDetailsList">
                    <div className="infrastructureDetailsBox">
                        <div className="infrastructureDetailsBoxThumbnail">
                            <img src={infrastructureDetail1} alt="" />
                        </div>
                        <div className="infrastructureDetailsBoxDetails">
                            <h2 className="title">Power Backup Systems</h2>
                            <p className='desc'>Robust power backup systems ensure uninterrupted cold storage and logistics operations, maintaining temperature control, product safety, and operational continuity during power outages.</p>
                        </div>
                    </div>
                    <div className="infrastructureDetailsBox">
                        <div className="infrastructureDetailsBoxDetails">
                            <h2 className="title">CCTV & Security</h2>
                            <p className='desc'>Comprehensive CCTV and security systems provide round-the-clock monitoring, controlled access, and asset protection, ensuring inventory safety, operational security, and compliance across all warehousing and logistics facilities.</p>
                        </div>
                        <div className="infrastructureDetailsBoxThumbnail">
                            <img src={infrastructureDetail2} alt="" />
                        </div>
                    </div>
                    <div className="infrastructureDetailsBox">
                        <div className="infrastructureDetailsBoxThumbnail">
                            <img src={infrastructureDetail3} alt="" />
                        </div>
                        <div className="infrastructureDetailsBoxDetails">
                            <h2 className="title">IT & Inventory Management Systems</h2>
                            <p className='desc'>Advanced IT and inventory management systems provide real-time visibility, accurate stock control, reporting, and seamless coordination across warehousing, transportation, and distribution operations.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfrastructureDetails;

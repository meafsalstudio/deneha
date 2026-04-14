import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import icon1 from '../../assets/images/service/icon1.png';
import icon2 from '../../assets/images/service/icon2.png';
import icon3 from '../../assets/images/service/icon3.png';
import icon4 from '../../assets/images/service/icon4.png';
import icon5 from '../../assets/images/service/icon5.png';
import icon6 from '../../assets/images/service/icon6.png';

const HomeTechnicalServices = () => {
    return (
        <section className="homeTechnicalServices">
            <div className="container">
                <div className="homeTechnicalServicesHead">
                    <div className="titleTag">
                        <div className="icon"><LiaSnowflakeSolid /></div>
                        <h3>Infrastructure</h3>
                    </div>
                    <h2 className="title">State-of-the-art facilities and technology-driven operations</h2>
                    <p className='desc'>Robust warehousing, certified cold storage, modern fleet, power backup, and secure systems ensuring reliable, compliant, and uninterrupted logistics operations.</p>
                </div>
            </div>
            <div className="homeTechnicalServicesList">
                <div className="homeTechnicalServicesBox">
                    <div className="icon">
                        <img src={icon1} alt="icon1" />
                    </div>
                    <h4>Warehousing Facilities</h4>
                    <p>Strategically located warehouses designed for safe storage and seamless distribution efficiency.</p>
                </div>
                <div className="homeTechnicalServicesBox">
                    <div className="icon">
                        <img src={icon2} alt="icon2" />
                    </div>
                    <h4>Cold Storage Capacity</h4>
                    <p>Scalable cold storage capacity supporting dairy, FMCG, and frozen goods.</p>
                </div>
                <div className="homeTechnicalServicesBox">
                    <div className="icon">
                        <img src={icon3} alt="icon3" />
                    </div>
                    <h4>Fleet Details</h4>
                    <p>Well-maintained refrigerated and insulated vehicles supporting safe product movement.</p>
                </div>
                <div className="homeTechnicalServicesBox">
                    <div className="icon">
                        <img src={icon4} alt="icon4" />
                    </div>
                    <h4>Power Backup Systems</h4>
                    <p>Robust power backup systems ensuring uninterrupted cold storage and logistics operations.</p>
                </div>
                <div className="homeTechnicalServicesBox">
                    <div className="icon">
                        <img src={icon5} alt="icon5" />
                    </div>
                    <h4>CCTV & Security</h4>
                    <p>Advanced CCTV and security infrastructure protecting inventory, assets, and operations.</p>
                </div>
                <div className="homeTechnicalServicesBox">
                    <div className="icon">
                        <img src={icon6} alt="icon6" />
                    </div>
                    <h4>IT & Inventory Management Systems</h4>
                    <p>Robust IT systems ensuring accurate stock management and operational reliability.</p>
                </div>
            </div>
        </section>
    );
};

export default HomeTechnicalServices;

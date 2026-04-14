import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import warehouse1 from "../../assets/images/warehouse/img1.webp";
import warehouse2 from "../../assets/images/warehouse/img2.webp";
import warehouse3 from "../../assets/images/warehouse/img3.webp";
import warehouse4 from "../../assets/images/warehouse/img4.webp";
import warehouse5 from "../../assets/images/warehouse/img5.webp";
import warehouse6 from "../../assets/images/warehouse/img6.webp";
import warehouse7 from "../../assets/images/warehouse/img7.webp";
import warehouse8 from "../../assets/images/warehouse/img8.webp";

const InfrastructureWarehousingFacilities = () => {
    return (
        <section className="infrastructureWarehousingFacilities">
            <div className="container">
                <div className="infrastructureWarehousingFacilitiesHead">
                    <div className="titleTag">
                        <div className="icon"><LiaSnowflakeSolid /></div>
                        <h3>Warehousing Facilities</h3>
                    </div>
                    <h2 className='title'>Reliable Cold Chain Warehousing Facilities</h2>
                </div>
                <div className="infrastructureWarehousingFacilitiesBody">
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse1} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Temperature-Controlled Warehouses</h3>
                            <p>Safe storage for temperature-sensitive perishable goods.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse2} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Multi-Zone Storage Facilities</h3>
                            <p>Segmented zones ensure optimal product preservation.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse3} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Strategically Located Warehouses</h3>
                            <p>Positioned for efficient regional and national distribution.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse4} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>High-Capacity Warehousing</h3>
                            <p>Spacious facilities handling large-volume storage efficiently.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse5} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Secure Warehouses</h3>
                            <p>CCTV and controlled access protect inventory.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse6} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Scalable Storage Solutions</h3>
                            <p>Flexible capacity adapting to business growth.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse7} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Advanced Inventory Management</h3>
                            <p>Real-time tracking and organized storage systems.</p>
                        </div>
                    </div>
                    <div className="infrastructureWarehousingFacilitiesBox">
                        <div className="infrastructureWarehousingFacilitiesBoxThumbnail">
                            <img src={warehouse8} alt="" />
                        </div>
                        <div className="infrastructureWarehousingFacilitiesBoxDetails">
                            <h3>Compliance-Focused Facilities</h3>
                            <p>Certified infrastructure adhering to quality standards.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfrastructureWarehousingFacilities;

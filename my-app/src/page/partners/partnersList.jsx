import React, { useState } from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import logo1 from '../../assets/images/companies/img1.png';
import logo2 from '../../assets/images/companies/img2.png';
import logo3 from '../../assets/images/companies/img3.png';
import logo4 from '../../assets/images/companies/img4.png';
import logo5 from '../../assets/images/companies/img6.png';
import logo6 from '../../assets/images/partners/img13.webp';
import logo7 from '../../assets/images/partners/img14.svg';
// import logo6 from '../../assets/images/partners/img6.png';
// import logo8 from '../../assets/images/partners/img8.png';
// import logo9 from '../../assets/images/partners/img9.png';
// import logo10 from '../../assets/images/partners/img10.png';
// import logo11 from '../../assets/images/partners/img11.png';
// import logo12 from '../../assets/images/partners/img12.png';

const PartnersList = () => {
    return (
        <>

            <section className="partnersList">
                <div className="partnersListBg"></div>
                <div className="container">
                    <div className="partnersListMain">
                        <div className="partnersListRow">
                            <div className="titleHead">
                                <h2>Principal Brands</h2>
                            </div>
                            <div className="partnersListRowList">
                                <div className="partnersListBox">
                                    <img src={logo1} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo2} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo3} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo5} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="partnersListRow">
                            <div className="titleHead">
                                <h2>Logistics Partners</h2>
                            </div>
                            <div className="partnersListRowList">
                                <div className="partnersListBox">
                                    <img src={logo6} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="partnersListRow">
                            <div className="titleHead">
                                <h2>Technology and Cold Chain Partners</h2>
                            </div>
                            <div className="partnersListRowList">
                                <div className="partnersListBox">
                                    <img src={logo7} alt="" />
                                </div>
                            </div>
                        </div>
                        {/* <div className="partnersListRow">
                            <div className="titleHead">
                                <h2>Cold Chain Associates</h2>
                            </div>
                            <div className="partnersListRowList">
                                <div className="partnersListBox">
                                    <img src={logo6} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo8} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo9} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo10} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo11} alt="" />
                                </div>
                                <div className="partnersListBox">
                                    <img src={logo12} alt="" />
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>

        </>
    );
};

export default PartnersList;

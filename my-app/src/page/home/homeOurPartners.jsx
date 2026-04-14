import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import companyImg from '../../assets/images/companyImg.webp';
import company1 from '../../assets/images/companies/img1.png';
import company2 from '../../assets/images/companies/img2.png';
import company3 from '../../assets/images/companies/img3.png';
import company4 from '../../assets/images/companies/img4.png';
import company5 from '../../assets/images/companies/img5.png';
import company6 from '../../assets/images/companies/img6.png';
import company7 from '../../assets/images/companies/img7.png';
import company8 from '../../assets/images/companies/img8.png';

const HomeOurPartners = () => {
    return (
        <section className="homeOurPartners">
            <div className="container">
                <div className="homeOurPartnersHead">
                    <div className="titleTag">
                        <div className="icon"><LiaSnowflakeSolid /></div>
                        <h3>Associated Partner</h3>
                    </div>
                    <h2 className='title'>Associated Partners Driving Logistics Excellence</h2>
                    <p className="desc">We use our fleet of reefer vehicles and work closely with trusted principals, logistics, and technology partners to deliver compliant, scalable, and reliable cold chain solutions.</p>
                </div>
                <div className="homeOurPartnersBody">
                    <div className="homeOurPartnersBodyThumbnail">
                        <img src={companyImg} alt="" />
                    </div>
                </div>
                <div className="homeOurPartnersList">
                    <div className="homeOurPartnersBox">
                        <img src={company1} alt="" />
                    </div>
                    <div className="homeOurPartnersBox">
                        <img src={company2} alt="" />
                    </div>
                    <div className="homeOurPartnersBox">
                        <img src={company6} alt="" />
                    </div>
                    <div className="homeOurPartnersBox">
                        <img src={company3} alt="" />
                    </div>
                    {/* <div className="homeOurPartnersBox">
                        <img src={company4} alt="" />
                    </div>
                    <div className="homeOurPartnersBox">
                        <img src={company5} alt="" />
                    </div>
                    <div className="homeOurPartnersBox">
                        <img src={company7} alt="" />
                    </div>
                    <div className="homeOurPartnersBox">
                        <img src={company8} alt="" />
                    </div> */}
                </div>
            </div>
        </section>
    );
};

export default HomeOurPartners;

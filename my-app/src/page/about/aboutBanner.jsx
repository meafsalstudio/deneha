import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import aboutBg from '../../assets/images/aboutBanner.webp';

const AboutBanner = () => {
    return (
        <section className="secondaryBanner">
            <div className="secondaryBannerThumbnail">
                <img src={aboutBg} alt="" />
            </div>
            <div className="container">
                <div className="secondaryBannerMain">
                    <div className="secondaryBannerContent">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>About Deneha Enterprises</h3>
                        </div>
                        <h2>Delivering Trusted</h2>
                        <h4>Cold Chain Logistics Solutions</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutBanner;

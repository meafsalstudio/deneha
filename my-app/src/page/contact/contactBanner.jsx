import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import infrastructureBg from '../../assets/images/contactBanner.webp';

const ContactBanner = () => {
    return (
        <section className="secondaryBanner">
            <div className="secondaryBannerThumbnail">
                <img src={infrastructureBg} alt="" />
            </div>
            <div className="container">
                <div className="secondaryBannerMain">
                    <div className="secondaryBannerContent">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Contact</h3>
                        </div>
                        <h2>Let’s Discuss</h2>
                        <h4>Your Logistics Requirements</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactBanner;

import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import serviceBanner from '../../assets/images/serviceBanner.webp';

const ServiceBanner = () => {
    return (
        <section className="secondaryBanner">
            <div className="secondaryBannerThumbnail">
                <img src={serviceBanner} alt="" />
            </div>
            <div className="container">
                <div className="secondaryBannerMain">
                    <div className="secondaryBannerContent">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Our Services</h3>
                        </div>
                        <h2>Integrated Logistics</h2>
                        <h4>And Cold Chain Services</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceBanner;

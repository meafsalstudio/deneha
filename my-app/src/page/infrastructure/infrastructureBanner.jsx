import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import infrastructureBg from '../../assets/images/InfrastructureBanner.webp';

const InfrastructureBanner = () => {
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
                            <h3>Infrastructure</h3>
                        </div>
                        <h2>Reliable Infrastructure</h2>
                        <h4>Supporting Logistics and Cold Chain</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfrastructureBanner;

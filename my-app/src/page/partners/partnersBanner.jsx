import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import infrastructureBg from '../../assets/images/partnersBanner.webp';

const PartnersBanner = () => {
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
                            <h3>Partners</h3>
                        </div>
                        <h2>Collaborative Partners</h2>
                        <h4>Strengthening Supply Chains</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnersBanner;

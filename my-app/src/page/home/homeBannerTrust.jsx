import React from 'react';
import icon1 from '../../assets/images/iconDelivery.png';
import icon2 from '../../assets/images/iconTime.png';
import icon3 from '../../assets/images/iconValue.png';

const HomeBannerTrust = () => {
    return (
        <section className="homeBannerTrust">
            <div className="container">
                <div className="homeBannerTrustList">
                    <div className="homeBannerTrustListBox">
                        <div className="icon">
                            <img src={icon1} alt="icon1" />
                        </div>
                        <h2>Proven Cold Chain Expertise</h2>
                        <p>Certified infrastructure, temperature-controlled systems, and experienced teams ensure safe, compliant handling across dairy, ice cream, FMCG, and perishables.</p>
                    </div>
                    <div className="homeBannerTrustListBox">
                        <div className="icon">
                            <img src={icon2} alt="icon2" />
                        </div>
                        <h2>End-to-End Logistics Support</h2>
                        <p>Integrated cold storage, transportation, and C&F distribution services delivering seamless operations, efficient market reach, and reduced supply chain complexity.</p>
                    </div>
                    <div className="homeBannerTrustListBox">
                        <div className="icon">
                            <img src={icon3} alt="icon3" />
                        </div>
                        <h2>Compliance-Driven Operations</h2>
                        <p>Strict adherence to regulatory standards, quality protocols, and transparent reporting builds trust with principals, partners, and enterprise clients.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeBannerTrust;

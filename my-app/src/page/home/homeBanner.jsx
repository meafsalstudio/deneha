import React from 'react';
import bannerVideo from '../../assets/videos/banner.mp4';
import bannerVideoWebm from '../../assets/videos/banner.webm';
import { GiFrozenOrb } from "react-icons/gi";
import { RiArrowRightFill } from "react-icons/ri";
import { Link } from 'react-router-dom';
import iso from '../../assets/images/iso.png';
import fssai from '../../assets/images/fssai.png';

const HomeBanner = () => {

    return (
        <>

            <section className="homeBanner">
                <div className="bannerVideo">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                    >
                        <source src={bannerVideo} type="video/mp4" />
                        <source src={bannerVideoWebm} type="video/webm" />
                        Your browser does not support the video tag.
                    </video>
                </div>
                <div className="container">
                    <div className="bannerContent">
                        <div className="isoCertified">
                            <div className="iconLogo">
                                <img src={iso} alt="" />
                            </div>
                            <div className="iconLogo">
                                <img src={fssai} alt="" />
                            </div>
                            <h4>Certified</h4>
                        </div>
                        <h1>Reliable C&F and Cold Chain Experts</h1>
                        <div className="bannerContentFooter">
                            <p>Reliable cold chain and C&F logistics ensuring compliance, efficiency.</p>
                            <Link to="/contact" className="secondaryBtn">
                                <div className="textBtn">Connect Now</div>
                                <div className="iconBtn"><RiArrowRightFill /></div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
};

export default HomeBanner;
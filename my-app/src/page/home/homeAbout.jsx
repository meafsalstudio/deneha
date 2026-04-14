import React from 'react';
import img1 from '../../assets/images/aboutImg1.webp';
import img2 from '../../assets/images/aboutImg2.webp';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { RiArrowRightFill } from "react-icons/ri";

const HomeAbout = () => {
    return (
        <section className="homeAbout">
            <div className="homeAboutStrip">
                <div className="container">
                    <div className="homeAboutStripMain">
                        <div className="homeAboutStripBox">
                            <h3 className='numbers'>350+</h3>
                            <p>MT Storage Capacity</p>
                        </div>
                        <div className="homeAboutStripBox">
                            <h3 className='numbers'>12+</h3>
                            <p>Reefer Vehicles</p>
                        </div>
                        <div className="homeAboutStripBox">
                            <h3 className='numbers'>4+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div className="homeAboutStripBox">
                            <h3 className='numbers'>100+</h3>
                            <p>Clients Served</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="homeAboutMain">
                    <div className="homeAboutCol1">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>About Deneha Enterprises</h3>
                        </div>
                    </div>
                    <div className="homeAboutCol2">
                        <h2 className='title'>Delivering integrated cold chain, transportation, and C&F services with trust, precision, and proven expertise.</h2>
                        <p>Deneha Enterprises is a trusted C&F and cold chain logistics partner delivering compliant storage, transportation, and distribution solutions through robust infrastructure, certified systems, and experienced teams serving regulated industries with reliability and operational excellence.</p>
                        <a href="/about" className='secondaryBtn'>
                            <div className="textBtn">Explore More</div>
                            <div className="iconBtn"><RiArrowRightFill /></div>
                        </a>
                    </div>
                    <div className="homeAboutCol3">
                        <div className="homeAboutImgBox1">
                            <img src={img1} alt="" />
                        </div>
                        <div className="homeAboutImgBox2">
                            <img src={img2} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeAbout;

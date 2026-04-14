import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { SlBadge } from "react-icons/sl";
import { RiBuilding2Line, Ri24HoursLine } from "react-icons/ri";
import { GrCompliance, GrTechnology } from "react-icons/gr";
import { IoGitNetworkOutline } from "react-icons/io5";

const AboutWhyChoose = () => {
    return (
        <section className="aboutWhyChoose">
            <div className="container">
                <div className="aboutWhyChooseMain">
                    <div className="aboutWhyChooseCol">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Why Choose Us</h3>
                        </div>
                        <h2 className='title'>What sets us apart in the cold chain logistics industry</h2>
                    </div>
                    <div className="aboutWhyChooseCol2">
                        <div className="aboutWhyChooseBox">
                            <div className="icon"><SlBadge /></div>
                            <h3>4+ Years Experience</h3>
                            <p>Proven track record in cold chain logistics</p>
                        </div>
                        <div className="emptyDiv"></div>
                        <div className="emptyDiv"></div>
                        <div className="aboutWhyChooseBox">
                            <div className="icon"><RiBuilding2Line /></div>
                            <h3>350 MT Capacity</h3>
                            <p>Infrastructure across strategic locations</p>
                        </div>
                        <div className="aboutWhyChooseBox">
                            <div className="icon"><GrCompliance /></div>
                            <h3>100% Compliance</h3>
                            <p>FSSAI, ISO certified operations</p>
                        </div>
                        <div className="emptyDiv"></div>
                        <div className="emptyDiv"></div>
                        <div className="aboutWhyChooseBox">
                            <div className="icon"><Ri24HoursLine /></div>
                            <h3>24/7 Operations</h3>
                            <p>Round-the-clock monitoring & support</p>
                        </div>
                        <div className="aboutWhyChooseBox">
                            <div className="icon"><GrTechnology /></div>
                            <h3>Advanced Technology</h3>
                            <p>WMS, GPS tracking, real-time reporting</p>
                        </div>
                        <div className="emptyDiv"></div>
                        <div className="emptyDiv"></div>
                        <div className="aboutWhyChooseBox">
                            <div className="icon"><IoGitNetworkOutline /></div>
                            <h3>Kerala and South India Network</h3>
                            <p>Strategic presence & distribution reach</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutWhyChoose;

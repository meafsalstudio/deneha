import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { PiAlarm, PiCalendarCheck, PiCheckCircle } from "react-icons/pi";
import { AiOutlineSafetyCertificate } from "react-icons/ai";

const AboutStory = () => {
    return (
        <section className="aboutStory">
            <div className="container">
                <div className="aboutStoryContent">
                    <div className="aboutStoryContentCol1">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Our Story</h3>
                        </div>
                    </div>
                    <div className="aboutStoryContentCol2">
                        <h4>Deneha Enterprises was founded with a vision to build dependable, compliant, and scalable cold chain and C&F logistics solutions for regulated industries.</h4>
                        <p>With robust infrastructure, certified processes, and experienced teams, we ensure safe storage, precise handling, and timely distribution. Our operations support dairy, FMCG, frozen food, and perishable brands by delivering efficient warehousing, temperature-controlled transportation, and structured distribution services. Driven by reliability and operational excellence, we enable principals and partners to achieve seamless market reach and consistent supply chain performance across regional and national markets.</p>
                    </div>
                </div>
                <div className="aboutStoryPoints">
                    <div className="aboutStoryPointsBox">
                        <div className="aboutStoryPointsBoxBg">
                            <div className="aboutStoryPointsBoxBgBox" />
                        </div>
                        <div className="icon"><PiAlarm /></div>
                        <div className="aboutStoryPointsBoxContent">
                            <h3 className='numbers'>350<sup>+</sup></h3>
                            <h4>MT Storage Capacity</h4>
                            <p>Temperature-controlled storage</p>
                        </div>
                    </div>

                    <div className="aboutStoryPointsBox">
                        <div className="aboutStoryPointsBoxBg">
                            <div className="aboutStoryPointsBoxBgBox" />
                        </div>
                        <div className="icon"><AiOutlineSafetyCertificate /></div>
                        <div className="aboutStoryPointsBoxContent">
                            <h3 className='numbers'>12<sup>+</sup></h3>
                            <h4>Reefer Vehicles</h4>
                            <p>Reliable temperature-controlled transportation</p>
                        </div>
                    </div>
                    <div className="aboutStoryPointsBox">
                        <div className="aboutStoryPointsBoxBg">
                            <div className="aboutStoryPointsBoxBgBox" />
                        </div>
                        <div className="icon"><PiCheckCircle /></div>
                        <div className="aboutStoryPointsBoxContent">
                            <h3 className='numbers'>4<sup>+</sup></h3>
                            <h4>Years Experience</h4>
                            <p>Demonstrated logistics industry expertise</p>
                        </div>
                    </div>
                    <div className="aboutStoryPointsBox">
                        <div className="aboutStoryPointsBoxBg">
                            <div className="aboutStoryPointsBoxBgBox" />
                        </div>
                        <div className="icon"><PiCalendarCheck /></div>
                        <div className="aboutStoryPointsBoxContent">
                            <h3 className='numbers'>100<sup>+</sup></h3>
                            <h4>Clients Served</h4>
                            <p>Supporting multiple industry-leading clients</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutStory;

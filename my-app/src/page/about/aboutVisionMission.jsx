import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { PiCheckCircle } from "react-icons/pi";
import visionMissionImage from '../../assets/images/vision.webp';
import missionVisionImage from '../../assets/images/mission.webp';

const AboutVisionMission = () => {
    return (
        <section className="aboutVisionMission">
            <div className="container">
                <div className="aboutVisionMissionMain">
                    <div className="aboutVisionMissionBox">
                        <div className="aboutVisionMissionThumbnail">
                            <img src={visionMissionImage} alt="" />
                        </div>
                        <div className="aboutVisionMissionDetails">
                            <div className="titleTag">
                                <div className="icon"><LiaSnowflakeSolid /></div>
                                <h3>Our Vision</h3>
                            </div>
                            <h2 className="title">Creating Seamless Logistics For Tomorrow’s Businesses</h2>
                            <p>To be the most trusted and technologically advanced cold chain logistics partner, ensuring product integrity from source to consumer.</p>
                            <ul>
                                <li>
                                    <div className="icon"><PiCheckCircle /></div>
                                    <h5>Deliver trusted cold chain solutions</h5>
                                </li>
                                <li>
                                    <div className="icon"><PiCheckCircle /></div>
                                    <h5>Build reliable supply chain partnerships</h5>
                                </li>
                                <li>
                                    <div className="icon"><PiCheckCircle /></div>
                                    <h5>Enable efficient, compliant logistics growth</h5>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="aboutVisionMissionBox">
                        <div className="aboutVisionMissionDetails">
                            <div className="titleTag">
                                <div className="icon"><LiaSnowflakeSolid /></div>
                                <h3>Our Mission</h3>
                            </div>
                            <h2 className="title">Delivering Happiness Through Excellence</h2>
                            <p>Deliver world-class cold chain infrastructure and C&F services through innovation, compliance, and customer-centricity.</p>
                            <ul>
                                <li>
                                    <div className="icon"><PiCheckCircle /></div>
                                    <h5>Ensure safe, compliant logistics operations</h5>
                                </li>
                                <li>
                                    <div className="icon"><PiCheckCircle /></div>
                                    <h5>Deliver reliable, efficient supply chains</h5>
                                </li>
                                <li>
                                    <div className="icon"><PiCheckCircle /></div>
                                    <h5>Support client growth and partnerships</h5>
                                </li>
                            </ul>
                        </div>
                        <div className="aboutVisionMissionThumbnail">
                            <img src={missionVisionImage} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutVisionMission;

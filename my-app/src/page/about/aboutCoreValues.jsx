import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";

const AboutCoreValues = () => {
    return (
        <section className="aboutCoreValues">
            <div className="container">
                <div className="aboutCoreValuesMain">
                    <div className="aboutCoreValuesCol">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Core Values</h3>
                        </div>
                        <h2 className='title'>Values Driving Our Operations</h2>
                    </div>
                    <div className="aboutCoreValuesCol2">
                        <div className="row">
                            <div className="aboutCoreValuesBox">
                                <div className="icon">1</div>
                                <div className="details">
                                    <h3>Reliability & Trust</h3>
                                    <p>We consistently deliver dependable logistics services, earning long-term trust through transparent operations, compliance, and performance.</p>
                                </div>
                            </div>
                            <div className="aboutCoreValuesBox">
                                <div className="icon">2</div>
                                <div className="details">
                                    <h3>Quality & Compliance</h3>
                                    <p>We adhere to strict quality standards and regulatory compliance, ensuring safe handling, consistent processes, and reliable logistics operations.</p>
                                </div>
                            </div>
                            <div className="aboutCoreValuesBox">
                                <div className="icon">3</div>
                                <div className="details">
                                    <h3>Innovation & Technology</h3>
                                    <p>We leverage modern technology and innovative systems to enhance visibility, efficiency, and control across logistics operations.</p>
                                </div>
                            </div>
                            <div className="aboutCoreValuesBox">
                                <div className="icon">4</div>
                                <div className="details">
                                    <h3>Customer Centricity</h3>
                                    <p>We prioritize customer needs by delivering responsive support, customized solutions, and reliable service at every stage.</p>
                                </div>
                            </div>
                            <div className="aboutCoreValuesBox">
                                <div className="icon">5</div>
                                <div className="details">
                                    <h3>Operational Excellence</h3>
                                    <p>We maintain operational excellence through disciplined processes, skilled teams, continuous improvement, and consistent performance across logistics operations.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutCoreValues;

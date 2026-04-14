import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { RiArrowRightFill } from "react-icons/ri";

const HomeContact = () => {
    return (
        <section className="homeContact">
            <div className="container">
                <div className="homeContactMain">
                    <div className="homeContactCol1">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Get in touch</h3>
                        </div>
                        <h2 className='title'>Connect With Our Team Today</h2>
                    </div>
                    <div className="homeContactCol2">
                        <a href="/contact" className='primaryBtn'>
                            <div className="textBtn">Contact Now</div>
                            <div className="iconBtn"><RiArrowRightFill /></div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeContact;

import React from 'react';
import AboutBanner from './aboutBanner';
import AboutStory from './aboutStory';
import AboutVisionMission from './aboutVisionMission';
import AboutCoreValues from './aboutCoreValues';
import HomeCertification from '../home/homeCertifications';
import AboutWhyChoose from './aboutWhyChoose';
import HomeContact from '../home/homeContact';

const About = () => {
    return (
        <>
            <AboutBanner />
            <AboutStory />
            <AboutVisionMission />
            <AboutCoreValues />
            <HomeCertification />
            <AboutWhyChoose />
            <HomeContact />
        </>
    );
};

export default About;

import React from 'react';
import ServiceBanner from './serviceBanner';
import ServiceList from './serviceList';
import ServiceAdditionalServices from './serviceAdditionalServices';
import HomeContact from '../home/homeContact';

const Services = () => {
    return (
        <>
            <ServiceBanner />
            <ServiceList />
            <ServiceAdditionalServices />
            <HomeContact />
        </>
    );
};

export default Services;

import React from 'react';
import InfrastructureBanner from './infrastructureBanner';
import InfrastructureWarehousingFacilities from './infrastructureWarehousingFacilities';
import InfrastructureColdStorage from './infrastructureColdStorage';
import InfrastructureFleetDetails from './infrastructureFleetDetails';
import InfrastructureDetails from './infrastructureDetails';
import HomeContact from '../home/homeContact';

const Infrastructure = () => {
    return (
        <>
            <InfrastructureBanner />
            <InfrastructureWarehousingFacilities />
            <InfrastructureColdStorage />
            <InfrastructureFleetDetails />
            <InfrastructureDetails />
            <HomeContact />
        </>
    );
};

export default Infrastructure;

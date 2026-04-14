import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { PiBuildingsDuotone } from "react-icons/pi";
import { TbCircleCheck } from "react-icons/tb";
import fleetImg1 from '../../assets/images/fleet1.webp';
import fleetImg2 from '../../assets/images/fleet2.webp';
import fleetImg3 from '../../assets/images/fleet3.webp';

const InfrastructureFleetDetails = () => {
    return (
        <section className="infrastructureFleetDetails">
            <div className="container">
                <div className="infrastructureFleetDetailsMain">
                    <div className="infrastructureFleetDetailsCol1">
                        <div className="titleTag">
                            <div className="icon"><LiaSnowflakeSolid /></div>
                            <h3>Fleet Details</h3>
                        </div>
                        <h2 className='title'>Dedicated Cold Chain Transport Fleet</h2>
                        <div className="unitsList">
                            <div className="unitsListBox">
                                <div className="unitsListBoxThumbnail"><img src={fleetImg1} alt="" /></div>
                                <div className="unitsListBoxContent">
                                    <h4>12+ units</h4>
                                    <p>Reefer Trucks</p>
                                </div>
                            </div>
                            <div className="unitsListBox">
                                <div className="unitsListBoxThumbnail"><img src={fleetImg2} alt="" /></div>
                                <div className="unitsListBoxContent">
                                    <h4>12+ units</h4>
                                    <p>Insulated Vehicles</p>
                                </div>
                            </div>
                            <div className="unitsListBox">
                                <div className="unitsListBoxThumbnail"><img src={fleetImg3} alt="" /></div>
                                <div className="unitsListBoxContent">
                                    <h4>Kerala and South India Network</h4>
                                    <p>Service Coverage</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="infrastructureFleetDetailsCol2">
                        <h3>Fleet Capabilities</h3>
                        <p>Advanced features ensuring cold chain integrity</p>
                        <div className="fleetCapabilitiesList">
                            <div className="fleetCapabilitiesListBox">
                                <div className="fleetCapabilitiesListBoxIcon"><TbCircleCheck /></div>
                                <div className="fleetCapabilitiesListBoxContent">
                                    <h4>Real-time GPS Tracking</h4>
                                    <p>Monitor vehicle location and route adherence 24/7</p>
                                </div>
                            </div>
                            <div className="fleetCapabilitiesListBox">
                                <div className="fleetCapabilitiesListBoxIcon"><TbCircleCheck /></div>
                                <div className="fleetCapabilitiesListBoxContent">
                                    <h4>Temperature Monitoring</h4>
                                    <p>Continuous cold chain temperature logging</p>
                                </div>
                            </div>
                            <div className="fleetCapabilitiesListBox">
                                <div className="fleetCapabilitiesListBoxIcon"><TbCircleCheck /></div>
                                <div className="fleetCapabilitiesListBoxContent">
                                    <h4>Multi-Temperature Zones</h4>
                                    <p>Simultaneous transport of different product types</p>
                                </div>
                            </div>
                            <div className="fleetCapabilitiesListBox">
                                <div className="fleetCapabilitiesListBoxIcon"><TbCircleCheck /></div>
                                <div className="fleetCapabilitiesListBoxContent">
                                    <h4>Regular Maintenance</h4>
                                    <p>Preventive maintenance schedule for reliability</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfrastructureFleetDetails;

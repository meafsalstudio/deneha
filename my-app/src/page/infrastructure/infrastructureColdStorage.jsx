import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import { PiBuildingsDuotone } from "react-icons/pi";

const InfrastructureColdStorage = () => {
    return (
        <section className="infrastructureColdStorage">
            <div className="container">
                <div className="infrastructureColdStorageHead">
                    <div className="titleTag">
                        <div className="icon"><LiaSnowflakeSolid /></div>
                        <h3>Cold storage capacity</h3>
                    </div>
                    <h2 className='title'>High-Capacity Cold Storage Solutions</h2>
                </div>
                <div className="infrastructureColdStorageList">
                    <div className="infrastructureColdStorageBox">
                        <div className="infrastructureColdStorageBoxCol1">
                            <div className="icon"><PiBuildingsDuotone /></div>
                            <h3>Kerala</h3>
                        </div>
                        <div className="infrastructureColdStorageBoxCol2">
                            <div className="col">
                                <p>Storage Capacity</p>
                                <h4>350 MT</h4>
                            </div>
                            <div className="col">
                                <p>Total Area</p>
                                <h4>5000 sq.ft</h4>
                            </div>
                            {/* <div className="col">
                                <p>Temperature</p>
                                <h4>Multi-temperature zones <br />(-25°C to +25°C)</h4>
                            </div> */}
                        </div>
                    </div>
                    <div className="infrastructureColdStorageBox">
                        <div className="infrastructureColdStorageBoxCol1">
                            <div className="icon"><PiBuildingsDuotone /></div>
                            <h3>Tamilnadu (Coimbatore)</h3>
                        </div>
                        <div className="infrastructureColdStorageBoxCol2">
                            <div className="col">
                                <p>Storage Capacity</p>
                                <h4>350 MT</h4>
                            </div>
                            <div className="col">
                                <p>Total Area</p>
                                <h4>5000 sq.ft</h4>
                            </div>
                            {/* <div className="col">
                                <p>Temperature</p>
                                <h4>Frozen, Chilled & Dry zones</h4>
                            </div> */}
                        </div>
                    </div>
                    {/* <div className="infrastructureColdStorageBox">
                        <div className="infrastructureColdStorageBoxCol1">
                            <div className="icon"><PiBuildingsDuotone /></div>
                            <h3>Karnataka</h3>
                        </div>
                        <div className="infrastructureColdStorageBoxCol2">
                            <div className="col">
                                <p>Storage Capacity</p>
                                <h4>25,000 MT</h4>
                            </div>
                            <div className="col">
                                <p>Total Area</p>
                                <h4>1,25,000 sq.ft</h4>
                            </div>
                            <div className="col">
                                <p>Temperature</p>
                                <h4>Frozen, Chilled & Dry zones</h4>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    );
};

export default InfrastructureColdStorage;

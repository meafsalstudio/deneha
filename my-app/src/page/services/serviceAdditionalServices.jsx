import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";

const ServiceAdditionalServices = () => {
    const [activeIndex, setActiveIndex] = React.useState(0);

    const services = [
        {
            title: "Reefer Plug-ins",
            description: "Reliable reefer plug-in facilities ensuring uninterrupted power supply for temperature-controlled vehicles during loading and holding operations."
        },
        {
            title: "Cross Docking",
            description: "Efficient cross docking services enabling quick transfer of goods, reducing storage time, handling costs, and improving delivery speed."
        },
        {
            title: "Repacking & Sorting",
            description: "Professional repacking and sorting services ensuring accurate segregation, compliant packaging, and efficient order fulfillment across distribution operations."
        },
        {
            title: "Inventory Management",
            description: "Technology-driven inventory management ensuring real-time visibility, accurate stock control, efficient tracking, and optimized warehouse operations."
        },
        {
            title: "Customer Order Processing",
            description: "Efficient customer order processing ensuring accurate order handling, timely fulfillment, documentation compliance, and seamless coordination across distribution operations."
        },
        {
            title: "Office Space / Admin Support",
            description: "Dedicated office space and administrative support services enabling smooth coordination, documentation management, and efficient on-site business operations."
        },
        {
            title: "Secondary Packing",
            description: "Secondary packing services ensuring secure packaging, product protection, compliance, and readiness for safe storage, transportation, and distribution."
        },
        {
            title: "Labeling & Barcoding",
            description: "Accurate labeling and barcoding services ensuring traceability, compliance, efficient inventory tracking, and error-free distribution operations."
        },
        {
            title: "Returns Handling",
            description: "Efficient returns handling processes ensuring proper inspection, documentation, segregation, and compliant reprocessing or disposal of returned goods."
        },
        {
            title: "Damage & Expiry Management",
            description: "Effective damage and expiry management ensuring timely identification, segregation, and proper handling of perished or damaged goods, minimizing losses."
        },
        {
            title: "Route Planning Support",
            description: "Optimized route planning support ensuring timely deliveries, reduced fuel costs, efficient fleet utilization, and improved overall logistics performance."
        }
    ];

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="serviceAdditionalServices">
            <div className="container">
                <div className="serviceAdditionalServicesHead">
                    <div className="titleTag">
                        <div className="icon"><LiaSnowflakeSolid /></div>
                        <h3>Additional Services</h3>
                    </div>
                    <h2 className='title'>Additional Value-Added Services</h2>
                </div>
                <div className="serviceAdditionalServicesMain">
                    <div className="serviceAdditionalServicesList">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={`serviceAdditionalServicesBox ${activeIndex === index ? 'active' : ''}`}
                                onClick={() => toggleAccordion(index)}
                            >
                                <div className="serviceAdditionalServicesBoxHead">
                                    <span className="serviceNumber">{(index + 1).toString().padStart(2, '0')}</span>
                                    <h4 className="serviceTitle">{service.title}</h4>
                                    <div className="accordionTrigger">
                                        <span className="icon"></span>
                                    </div>
                                </div>
                                <div className="serviceAdditionalServicesBoxBody">
                                    <p>{service.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceAdditionalServices;

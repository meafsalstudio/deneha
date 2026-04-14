import React from 'react';
import { PiWhatsappLogoDuotone, PiPhoneCallDuotone } from "react-icons/pi";

const QuickCta = () => {
    return (
        <>
            <div className="quickCta">
                <a href="https://wa.me/919962233693?text=Hello! I would like to inquire about your services." target="_blank" rel="noreferrer"><PiWhatsappLogoDuotone /></a>
                <a href="tel:+919962233693"><PiPhoneCallDuotone /></a>
            </div>
        </>
    );
};

export default QuickCta;

import React from "react";

const ContactMap = () => {
    return (
        <section className="contactMap">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4720.972074132417!2d76.2964215!3d10.0846516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080f0ba6f70307%3A0xf7c11ae4241b5785!2sDeneha%20Enterprises%20(Eloor)!5e1!3m2!1sen!2sin!4v1768891690500!5m2!1sen!2sin"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
        </section>
    );
};

export default ContactMap;
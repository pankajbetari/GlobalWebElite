"use client"

import React from 'react'
import { IoLogoWhatsapp } from "react-icons/io";
import whatsappiconstyle from "@/app/style/whatsappchatstyle.module.css"

const WhatsappChat = () => {
    const phoneNumber = "919576502251"; // Country code ke saath
    const message = "Hello pawan jii, mujhe aapki website ke baare me jankari chahiye.";

    const openWhatsApp = () => {
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    };


    return (
        <>

            <button onClick={openWhatsApp} className={whatsappiconstyle.whatsappchatbtn}>
                <span>
                    <IoLogoWhatsapp size={45} color='green' />
                </span>
            </button>

        </>
    )
}

export default WhatsappChat

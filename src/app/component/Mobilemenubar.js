import React from 'react'
import Link from 'next/link'
import menubarstyle from "@/app/style/mobilemenubarpage.module.css"

const Mobilemenubar = () => {
    return (
        <>
            <div className={menubarstyle.container}>
                <div className={menubarstyle.container_box}>
                    <Link href="/"> Home</Link>
                </div>

                <div className={menubarstyle.container_box}>
                    <Link href="/About"> About</Link>
                </div>

                <div className={menubarstyle.container_box}>
                    <Link href="/Service"> Service</Link>
                </div>

                <div className={menubarstyle.container_box}>
                    <Link href="/Project"> Project</Link>
                </div>

                <div className={menubarstyle.container_box_btn}>
                    <Link href="/Contact_Us"> Contact Us</Link>
                </div>
            </div>

        </>
    )
}

export default Mobilemenubar

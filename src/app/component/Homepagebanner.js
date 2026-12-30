import React from 'react'
import Link from 'next/link'
import pagestyle from "@/app/style/homepage.module.css"

const Homepagebanner = () => {
    return (
        <>

            <div className={pagestyle.container}>
                <div className={pagestyle.container_box}>
                    <span>Actionable Reports to Grow your Business</span>
                    <p>Global Web Elite – Your trusted partner for fast, modern, and results-driven websites & web apps.
                        We build smart digital solutions to grow your business online..</p>

                        <div className={pagestyle.container_box_btn}>
                            <button> 
                                <Link href="/">Start Now</Link>
                            </button>
                           
                        </div>
                </div>
            </div>

        </>
    )
}

export default Homepagebanner

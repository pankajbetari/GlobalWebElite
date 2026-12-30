import React from 'react'
import Image from 'next/image'
import servicestyle from "@/app/style/servicepage.module.css"

const OurService = () => {
    return (
        <>
            <div className={servicestyle.container_heading}>
                <span>___ What We Do ? ___</span>
                <p><b>Global Web Elite</b> offers a wide range of services to help your business succeed online.</p>
            </div>

            <div className={servicestyle.container}>
                <div className={servicestyle.container_box}>
                    <div className={servicestyle.container_box_image}>
                        <Image src="/web.avif" width={100} height={100} alt='image' />
                    </div>

                    <div className={servicestyle.container_box_detail} >
                        <span>WEB DEVELOPMENT</span>
                        <p>We specialize in creating stunning, responsive,
                            and user-friendly
                            websites that perform flawlessly across all devices.</p>
                    </div>


                </div>
                <div className={servicestyle.container_box}>
                    <div className={servicestyle.container_box_image}>
                        <Image src="/digitalmarketing.webp" width={100} height={100} alt='image' />
                    </div>

                    <div className={servicestyle.container_box_detail} >
                        <span>DIGITAL MARKETING</span>
                        <p>We specialize in creating stunning, responsive,
                            and user-friendly
                            websites that perform flawlessly across all devices.</p>
                    </div>


                </div>
                <div className={servicestyle.container_box}>
                    <div className={servicestyle.container_box_image}>
                        <Image src="/app1.webp" width={100} height={100} alt='image' />
                    </div>

                    <div className={servicestyle.container_box_detail} >
                        <span>APP DEVELOPMENT</span>
                        <p>We specialize in creating stunning, responsive,
                            and user-friendly
                            websites that perform flawlessly across all devices.</p>
                    </div>


                </div>
                <div className={servicestyle.container_box}>
                    <div className={servicestyle.container_box_image}>
                        <Image src="/ecommerce.webp" width={100} height={100} alt='image' />
                    </div>

                    <div className={servicestyle.container_box_detail} >
                        <span>E-commerce DEVELOPMENT</span>
                        <p>We specialize in creating stunning, responsive,
                            and user-friendly
                            websites that perform flawlessly across all devices.</p>
                    </div>


                </div>
                
            </div>
        </>
    )
}

export default OurService

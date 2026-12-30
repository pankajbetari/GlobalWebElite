import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BsInstagram } from "react-icons/bs";
import footerstyle from "@/app/style/footer.module.css"
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareYoutube } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className={footerstyle.footerbar}>

            <div className={footerstyle.container}>

                <div className={footerstyle.container_content}>

                    <div className={footerstyle.container_content_image}>
                        <span>
                            <Image src="/logo.png" width={100} height={100} alt='logo' />
                        </span>
                    </div>

                    <div className={footerstyle.container_content_para}>
                        <p>
                            We specialize in designing and developing stunning,
                            user-friendly websites that help your business thrive
                            in the digital world.
                        </p>
                    </div>

                    <div className={footerstyle.container_content_para}>
                        <ul>
                            <li>
                               <Link  href="/"> <span><FaSquareFacebook size={34}/></span></Link>
                            </li>
                            <li>
                                <Link href="/"><span><FaSquareInstagram  size={34}/></span></Link>
                            </li>
                            <li>
                               <Link href="/"> <span><FaLinkedin size={34}/></span></Link>
                            </li>
                            <li>
                                <Link href="/"><span><FaSquareYoutube size={34}/></span></Link>
                            </li>
                        </ul>
                    </div>



                </div>

                <div className={footerstyle.footer_menu}>
                    <span> Menu</span>
                    <ul>
                        <li>
                            <Link href="/">Home</Link>
                        </li>
                        <li>
                            <Link href="/">Service</Link>
                        </li>
                        <li>
                            <Link href="/">About</Link>
                        </li>
                        <li>
                            <Link href="/">Projects</Link>
                        </li>
                    </ul>
                </div>


                <div className={footerstyle.footer_menu}>
                    <span> Legal</span>
                    <ul>
                        <li>

                           {/* <span> <BsInstagram size={25} /></span> */}

                            <Link href="/">Privacy Policy</Link>
                        </li>
                        <li>
                            <Link href="/">Term & Condition</Link>
                        </li>
                        <li>
                            <Link href="/">Refund Policy</Link>
                        </li>
                        <li>
                            <Link href="/">Disclaimer</Link>
                        </li>
                    </ul>
                </div>


                <div className={footerstyle.footer_menu_address}>
                    <span  className={footerstyle.footer_menu_address_head}>Address</span>
                    <ul>
                        
                        <li>
                            <span><IoCall  size={20}/></span>
                          <span>  +91 9576502251</span>
                        </li>
                        <li>
                            <span><IoIosMail size={20}/></span>
                            <span>globalwebelitesupport@gmail.com</span>

                        </li>
                        <li>
                            <span>< FaLocationDot size={20}/></span>
                          <span>  2nd floor , Naya-bans , noida , sector 15 ,utter-pradesh-210301</span>
                        </li>

                    </ul>
                </div>





            </div>

            <div>

                <p>
                    Copyright © 2024 <b style={{ color: "blue" }}>Global WebElite</b>. All right reserved
                </p>
            </div>


        </div>
    )
}

export default Footer

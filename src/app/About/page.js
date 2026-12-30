import React from 'react'
import Link from 'next/link'
import Header from '../component/Header'
import Footer from '../component/Footer'
import Intro from '../component/Intro'
import Pagebanner from '../component/Pagebanner'
import aboutstyle from "@/app/About/about.module.css"
import { CiSearch } from "react-icons/ci";
import { IoCodeSharp } from "react-icons/io5";
import { LuPenTool } from "react-icons/lu";
import { RiSpaceShip2Line } from "react-icons/ri";
import { CiCircleCheck } from "react-icons/ci";
import { CgWebsite } from "react-icons/cg";
import { LuComputer } from "react-icons/lu";
import { FaDatabase } from "react-icons/fa";
import { FaMobileAlt } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa6";
import { FaPenNib } from "react-icons/fa";

const page = () => {
    return (
        <>
            <Header />
            <Pagebanner
                Title="About"
                Desc="This is a About page"
            />

            <Intro />

            {/* process section */}

            <div className={aboutstyle.process_container}>

                <div className={aboutstyle.process_container_heading}>
                    <span>
                        Our Proven Process
                    </span>
                </div>


                <div className={aboutstyle.process_container_desc}>
                    <span>
                        A systematic approach to turning complex challenges into elegant digital solutions.
                    </span>
                </div>

                <div className={aboutstyle.process_container_content}>
                    <div className={aboutstyle.process_container_content_box1}>
                        <div className={aboutstyle.box1_icon}>
                            <span><CiSearch size={25} /></span>
                            <span>01</span>
                        </div>
                        <div className={aboutstyle.box1_head}>
                            <span>Research</span>
                        </div>
                        <div className={aboutstyle.box1_desc}>
                            <span>We dive deep into your business goals, target audience, and market landscape.</span>
                        </div>

                    </div>
                    <div className={aboutstyle.process_container_content_box2}>
                        <div className={aboutstyle.box1_icon}>
                            <span><LuPenTool size={25} /></span>
                            <span>02</span>
                        </div>
                        <div className={aboutstyle.box1_head}>
                            <span>Strategy & Design</span>
                        </div>
                        <div className={aboutstyle.box1_desc}>
                            <span>Crafting intuitive user experiences and striking visual identities that convert.</span>
                        </div>
                    </div>
                    <div className={aboutstyle.process_container_content_box3}>
                        <div className={aboutstyle.box1_icon}>
                            <span><IoCodeSharp size={25} /></span>
                            <span>03</span>
                        </div>
                        <div className={aboutstyle.box1_head}>
                            <span>Engineering</span>
                        </div>
                        <div className={aboutstyle.box1_desc}>
                            <span>Building robust, scalable, and blazingly fast technical infrastructure.</span>
                        </div>
                    </div>
                    <div className={aboutstyle.process_container_content_box4}>
                        <div className={aboutstyle.box1_icon}>
                            <span><RiSpaceShip2Line size={25} /></span>
                            <span>04</span>
                        </div>
                        <div className={aboutstyle.box1_head}>
                            <span>Launch & Scale</span>
                        </div>
                        <div className={aboutstyle.box1_desc}>
                            <span>Deploying flawlessly and continuously optimizing for maximum growth.</span>                        </div>
                    </div>

                </div>




            </div>


            {/* our tech master detail */}

            <div className={aboutstyle.ourtech_container}>

                <div className={aboutstyle.ourtech_container_left}>
                    <div className={aboutstyle.ourtech_container_heading}>
                        <span>Our Tech Mastery</span>
                    </div>

                    <div className={aboutstyle.ourtech_container_desc}>
                        <span>
                            <p>
                                We don't tie ourselves to a single technology. We select the right tools for your specific business requirements,
                                ensuring scalability, security, and exceptional performance.
                            </p>
                        </span>

                    </div>

                    <div className={aboutstyle.ourtech_container_highlight}>
                        <p>
                            <span>  <CiCircleCheck size={20} style={{ color: "blue" }} /></span>
                            <span>
                                High-Performance React & Next.js

                            </span>
                        </p>
                        <p>
                            <span><CiCircleCheck size={20} style={{ color: "blue" }} /></span>
                            <span>
                                Robust Node.js & Python Backend

                            </span>
                        </p>
                        <p>
                            <span>  <CiCircleCheck size={20} style={{ color: "blue" }} /></span>
                            <span>
                                Scalable AWS Cloud Infrastructure


                            </span>
                        </p>
                        <p>
                            <span>  <CiCircleCheck size={20} style={{ color: "blue" }} /></span>
                            <span>
                                Modern E-commerce Platforms

                            </span>
                        </p>

                    </div>

                </div>

                <div className={aboutstyle.ourtech_container_right}>

                    <div className={aboutstyle.ourtech_container_right_content}>

                        <div className={aboutstyle.ourtech_box}>
                            <div className={aboutstyle.ourtech_box_icon}>
                                <span>< CgWebsite size={25}/></span>
                            </div>
                            <div className={aboutstyle.ourtech_box_title}>
                                <span>Frontend</span>
                            </div>
                            <div className={aboutstyle.ourtech_box_type}>
                                <span>React , Next.js</span>
                            </div>
                        </div>
                        <div className={aboutstyle.ourtech_box}>
                            <div className={aboutstyle.ourtech_box_icon}>
                                <span>< LuComputer size={25}/></span>
                            </div>
                            <div className={aboutstyle.ourtech_box_title}>
                                <span>Backend</span>
                            </div>
                            <div className={aboutstyle.ourtech_box_type}>
                                <span>Node.js , Python</span>
                            </div>
                        </div>
                        <div className={aboutstyle.ourtech_box}>
                            <div className={aboutstyle.ourtech_box_icon}>
                                <span>< FaDatabase size={25}/></span>
                            </div>
                            <div className={aboutstyle.ourtech_box_title}>
                                <span>Database</span>
                            </div>
                            <div className={aboutstyle.ourtech_box_type}>
                                <span>MySQL , PostgreSQL</span>
                            </div>
                        </div>
                        <div className={aboutstyle.ourtech_box}>
                            <div className={aboutstyle.ourtech_box_icon}>
                                <span>< FaMobileAlt  size={25}/></span>
                            </div>
                            <div className={aboutstyle.ourtech_box_title}>
                                <span>Mobile </span>
                            </div>
                            <div className={aboutstyle.ourtech_box_type}>
                                <span>React Native, Flutter</span>
                            </div>
                        </div>
                        <div className={aboutstyle.ourtech_box}>
                            <div className={aboutstyle.ourtech_box_icon}>
                                <span>< FaGlobe size={25}/></span>
                            </div>
                            <div className={aboutstyle.ourtech_box_title}>
                                <span>Cloud</span>
                            </div>
                            <div className={aboutstyle.ourtech_box_type}>
                                <span>AWS, Vercel,  Cloud</span>
                            </div>
                        </div>
                        <div className={aboutstyle.ourtech_box}>
                            <div className={aboutstyle.ourtech_box_icon}>
                                <span><FaPenNib size={25}/></span>
                            </div>
                            <div className={aboutstyle.ourtech_box_title}>
                                <span>UI/UX Design</span>
                            </div>
                            <div className={aboutstyle.ourtech_box_type}>
                                <span>Figma, tailwindCss</span>
                            </div>
                        </div>

                    </div>


                </div>

            </div>




            <div className={aboutstyle.getintouch_conatiner}>
                <div className={aboutstyle.getintouch_conatiner_content}>
                    <span> Ready to partner with us?</span>
                    <p>We are here to help you with your business needs.
                        Contact us today to get started.</p>
                    <button className={aboutstyle.getintouch_button}><Link href="/">Get In Touch</Link></button>

                </div>

            </div>


            <Footer />

        </>
    )
}

export default page

import React from 'react'
import Header from '../component/Header'
import Link from 'next/link'
import Footer from '../component/Footer'
import OurService from '../component/OurService'
import Pagebanner from '../component/Pagebanner'
import servicepagestyle from "@/app/Service/servicestyle.module.css"
import { FaLaptopCode } from "react-icons/fa6";
import { CiMobile2 } from "react-icons/ci";
import { CiShop } from "react-icons/ci";
import { FaRegHospital } from "react-icons/fa";
import { GiCommercialAirplane } from "react-icons/gi";
import { TbSpeakerphone } from "react-icons/tb";
import aboutstyle from "@/app/About/about.module.css"

const page = () => {
  return (
    <>
      <Header />
      <Pagebanner
        Title="Our Service"
        Desc="Learn about Global_webelite, a leading web development, digital marketing, and IT solutions company helping businesses grow online."
      />
      {/* <OurService /> */}

      {/* our all service */}

      <div className={servicepagestyle.service_container}>
        <div className={servicepagestyle.service_container_heading}>
          <span>
            Our Services
          </span>
        </div>
        <div className={servicepagestyle.service_container_desc}>
          <span>
            Custom IT Solutions for Your Successful Business
          </span>
        </div>


        <div className={servicepagestyle.service_container_div}>
          <div className={servicepagestyle.service_container_box}>
            <div className={servicepagestyle.service_container_box_icon}>
              <span><  FaLaptopCode size={30} style={{ color: "blue" }} /></span>
            </div>
            <div className={servicepagestyle.service_container_box_title}>
              <span>Web Design & Development</span>
            </div>
            <div className={servicepagestyle.service_container_box_desc}>
              <span>Custom, high-velocity web platforms, enterprise portals, and SaaS applications built
                for sub-second speeds and massive scale.</span>
            </div>

          </div>
          <div className={servicepagestyle.service_container_box}>
            <div className={servicepagestyle.service_container_box_icon}>
              <span><   CiMobile2 size={30} style={{ color: "blue" }} /></span>
            </div>
            <div className={servicepagestyle.service_container_box_title}>
              <span>Mobile App Development</span>
            </div>
            <div className={servicepagestyle.service_container_box_desc}>
              <span>Custom, high-velocity web platforms, enterprise portals, and SaaS applications built
                for sub-second speeds and massive scale.</span>
            </div>

          </div>
          <div className={servicepagestyle.service_container_box}>
            <div className={servicepagestyle.service_container_box_icon}>
              <span><   CiShop size={30} style={{ color: "blue" }} /></span>
            </div>
            <div className={servicepagestyle.service_container_box_title}>
              <span>E-Commerce Development</span>
            </div>
            <div className={servicepagestyle.service_container_box_desc}>
              <span>Custom, high-velocity web platforms, enterprise portals, and SaaS applications built
                for sub-second speeds and massive scale.</span>
            </div>

          </div>
          <div className={servicepagestyle.service_container_box}>
            <div className={servicepagestyle.service_container_box_icon}>
              <span><  FaRegHospital size={30} style={{ color: "blue" }} /></span>
            </div>
            <div className={servicepagestyle.service_container_box_title}>
              <span>Healthcare Solutions</span>
            </div>
            <div className={servicepagestyle.service_container_box_desc}>
              <span>Custom, high-velocity web platforms, enterprise portals, and SaaS applications built
                for sub-second speeds and massive scale.</span>
            </div>

          </div>
          <div className={servicepagestyle.service_container_box}>
            <div className={servicepagestyle.service_container_box_icon}>
              <span><  GiCommercialAirplane size={30} style={{ color: "blue" }} /></span>
            </div>
            <div className={servicepagestyle.service_container_box_title}>
              <span>Tour and Travel</span>
            </div>
            <div className={servicepagestyle.service_container_box_desc}>
              <span>Custom, high-velocity web platforms, enterprise portals, and SaaS applications built
                for sub-second speeds and massive scale.</span>
            </div>

          </div>
          <div className={servicepagestyle.service_container_box}>
            <div className={servicepagestyle.service_container_box_icon}>
              <span><  TbSpeakerphone size={30} style={{ color: "blue" }} /></span>
            </div>
            <div className={servicepagestyle.service_container_box_title}>
              <span>Digital Marketing</span>
            </div>
            <div className={servicepagestyle.service_container_box_desc}>
              <span>Custom, high-velocity web platforms, enterprise portals, and SaaS applications built
                for sub-second speeds and massive scale.</span>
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

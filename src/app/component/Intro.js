import React from 'react'
import Image from 'next/image'
import introstyle from "@/app/style/intro.module.css"

const Intro = () => {
  return (
    <>

      {/* <div className={introstyle.container}> */}

      <div className={introstyle.container_heading}>
        <span>____ Who We Are ? ____</span>
      </div>

      <div className={introstyle.container_intro}>

        <div className={introstyle.container_intro_image}>
          <Image src="/introimg1.png" width={100} height={100} alt='image' />
        </div>

        <div className={introstyle.container_intro_paragraph}>
          <span><b>Global Web Elite</b></span>
          <p>
            At Global Web Elite, we are a team of skilled digital marketing strategists, web developers, designers, and content creators.
            Our diverse expertise ensures that we deliver comprehensive solutions tailored to your unique business needs.
            We are passionate about leveraging technology to transform businesses and drive success and that makes Webelite,
            best marketing agency & web developer company in India.
          </p>

        </div>

      </div>

      <div className={introstyle.container_intro} >



        <div className={introstyle.container_intro_paragraph}>
          <span><b>Our Mission</b></span>
          <p>
            At Global Web Elite, our mission is to empower businesses by crafting innovative digital solutions that drive growth and success. We are committed to delivering exceptional web development and digital marketing services that enhance online presence,
            engage audiences, and convert visitors into loyal customers.
          </p>

        </div>


        <div className={introstyle.container_intro_image}>
          <Image src="/introimg2.png" width={150} height={100} alt='image' />
        </div>

      </div>

      {/* </div> */}
    </>
  )
}

export default Intro

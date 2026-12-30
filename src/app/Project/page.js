import React from 'react'
import Image from 'next/image'
import Header from '../component/Header'
import Footer from '../component/Footer'
import Pagebanner from '../component/Pagebanner'
import Ourproject from '../component/Ourproject'
import workstyle from "@/app/Project/projectstyle.module.css"

const page = () => {
  return (
    <>
      <Header />
      <Pagebanner
        Title="Project"
        Desc="This Is a Project Page."
      />

      {/* <Ourproject/> */}


      <div className={workstyle.container}>
        <div className={workstyle.container_heading}>
          <span>Our Project</span>
        </div>

        <div className={workstyle.container_desc}>
          <span>Some Our Successfull Deliver Projects</span>
        </div>


        <div className={workstyle.project_container}>
          <div className={workstyle.project_container_box}>
            <div className={workstyle.project_image}>
             
                <Image src="/project3.png" width={400} height={100} alt='image' />
          
            </div>

            <div className={workstyle.project_detail}>
              <ul>
                <li>
                  <span className={workstyle.span_question}>Project Name :</span>
                  <span>Admin Pannel</span>
                </li>
                <li>
                  <span className={workstyle.span_question}>Techonology :</span>
                  <span>React , Node.js</span>
                </li>
              </ul>
            </div>

          </div>
          <div className={workstyle.project_container_box}>
            <div className={workstyle.project_image}>
             
                <Image src="/project1.png" width={400} height={100} alt='image' />
          
            </div>

            <div className={workstyle.project_detail}>
              <ul>
                <li>
                  <span className={workstyle.span_question}>Project Name :</span>
                  <span>Company Portfolio</span>
                </li>
                <li>
                  <span className={workstyle.span_question}>Techonology :</span>
                  <span>React , Next.js</span>
                </li>
              </ul>
            </div>

          </div>
          <div className={workstyle.project_container_box}>
            <div className={workstyle.project_image}>
             
                <Image src="/project4.png" width={400} height={100} alt='image' />
          
            </div>

            <div className={workstyle.project_detail}>
              <ul>
                <li>
                  <span className={workstyle.span_question}>Project Name :</span>
                  <span>E-commerce </span>
                </li>
                <li>
                  <span className={workstyle.span_question}>Techonology :</span>
                  <span>React , Next.js</span>
                </li>
              </ul>
            </div>

          </div>
          <div className={workstyle.project_container_box}>
            <div className={workstyle.project_image}>
             
                <Image src="/project1.png" width={400} height={100} alt='image' />
          
            </div>

            <div className={workstyle.project_detail}>
              <ul>
                <li>
                  <span className={workstyle.span_question}>Project Name :</span>
                  <span>Company Portfolio</span>
                </li>
                <li>
                  <span className={workstyle.span_question}>Techonology :</span>
                  <span>React , Next.js</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>



      <Footer />

    </>
  )
}

export default page

import React from 'react'
import bannerstyle from "@/app/style/banner.module.css"
const Homebanner = () => {
    return (
        <>
            <div className={bannerstyle.banner}>
                <div className={bannerstyle.banner_container}>

                    <div className={bannerstyle.banner_container_heading}>
                        <h1>Welcome to</h1>  <span style={{ color: "blue" }}>&thinsp;Global Web Elite.</span>
                    </div>

                    <div className={bannerstyle.banner_container_content}>
                        <p>We are the top marketing agency in Noida.
                            Specializing in web development, SEO, PPC, and
                            social media. Enhance your digital presence with us!
                        </p>
                    </div>

                    <div className={bannerstyle.banner_container_btn}>
                        <button style={{ color: "#FFFF", backgroundColor: "blue" }}>Contact Us </button>
                        <button>Learn More</button>
                    </div>


                </div>


                <div className={bannerstyle.banner_happyclient}>

                    <div className={bannerstyle.banner_happyclient_col}>
                        <span style={{fontSize:"1.5rem", fontWeight:"bold"}}>100+</span>
                        <span>Happy Customers</span>
                    </div>

                    <div className={bannerstyle.banner_happyclient_col}>
                        <span style={{fontSize:"1.5rem", fontWeight:"bold"}}>150+</span>
                        <span>Success Project</span>
                    </div>

                    <div className={bannerstyle.banner_happyclient_col}>
                        <span style={{fontSize:"1.5rem", fontWeight:"bold"}}>160%</span>
                        <span>Conversion Rate Increased</span>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Homebanner

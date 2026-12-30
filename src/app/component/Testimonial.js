import React from 'react'
import testistyle from "@/app/style/testimonial.module.css"
import Image from 'next/image'

const Testimonial = () => {
    return (
        <>
            <div className={testistyle.container_heading}>
                <span>Testimonials</span>
                <p>We have many good
                    Client's Review</p>
            </div>

            <div className={testistyle.container}>
                <div className={testistyle.container_box}>

                    <div className={testistyle.container_box_head}>

                        <div className={testistyle.container_box_head_image}>
                            <Image src="/profile.png" width={100} height={100} alt='image' />
                        </div>

                        <div className={testistyle.container_box_head_right}>
                            <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Pawan Kumar</span>
                            <span>Business Man</span>
                        </div>

                    </div>
                    <div className={testistyle.container_box_para}>
                        <p>
                            Webelite Builders is the best marketing agency in Kolkata! Their expertise in web development, SEO, and social media marketing has transformed our online presence. The team is professional,
                            responsive, and truly understands our business needs.
                        </p>

                    </div>

                </div>
                <div className={testistyle.container_box}>

                    <div className={testistyle.container_box_head}>

                        <div className={testistyle.container_box_head_image}>
                            <Image src="/profile.png" width={100} height={100} alt='image' />
                        </div>

                        <div className={testistyle.container_box_head_right}>
                            <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Rishikesh Kumar</span>
                            <span>Shop Owner</span>
                        </div>

                    </div>
                    <div className={testistyle.container_box_para}>
                        <p>
                            Webelite Builders is the best marketing agency in Kolkata! Their expertise in web development, SEO, and social media marketing has transformed our online presence. The team is professional,
                            responsive, and truly understands our business needs.
                        </p>

                    </div>

                </div>
            </div>
        </>
    )
}

export default Testimonial

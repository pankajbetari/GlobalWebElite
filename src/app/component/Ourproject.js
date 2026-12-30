import React from 'react'
import Image from 'next/image'
import projectpagestyle from "@/app/style/projectpage.module.css"

const Ourproject = () => {
    return (
        <>


            <div className={projectpagestyle.container_heading}>
                <span> __ Our Project __</span>
                <p>Some Our Successfull Deliver Projects.</p>
            </div>

            <div className={projectpagestyle.container}>

                <div className={projectpagestyle.container_box}>
                    <Image src="/app1.webp" width={100} height={100} alt='image' />
                    <div className={projectpagestyle.overlay}>
                        <h3>Project Title</h3>
                        <p>Ye project ki short description hai.</p>
                    </div>
                </div>




                <div className={projectpagestyle.container_box}>
                    <Image src="/project1.png" width={100} height={100} alt='image' />

                     <div className={projectpagestyle.overlay}>
                        <h3>Project Title</h3>
                        <p>Ye project ki short description hai.</p>
                    </div>
                </div>
                <div className={projectpagestyle.container_box}>
                    <Image src="/project2.png" width={100} height={100} alt='image' />

                     <div className={projectpagestyle.overlay}>
                        <h3>Project Title</h3>
                        <p>Ye project ki short description hai.</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Ourproject

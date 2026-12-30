"use client"
import { useState } from 'react'
import axios from 'axios'
import Header from '../component/Header'
import Footer from '../component/Footer'
import contactstyle from "@/app/Contact_Us/contactpagestyle.module.css"
import { FaWhatsapp } from "react-icons/fa6";

const page = () => {

    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        mobile: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const { data } = await axios.post("http://localhost:3000/api/contactme", formdata);

            alert(data.message);

            setFormdata({
                name: "",
                email: "",
                mobile: "",
                message: "",
            });
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message || "Something went wrong"
            );
        }
    };






    return (
        <>
            <Header />
            <section>
                <div className={contactstyle.container}>
                    <div className={contactstyle.container_left}>
                        <span>Contact Us</span>
                        <p>We are available for questions, feedback, or
                            collaboration opportunities. Let us know how we can help!</p>

                        <p>You can also contact us at <b>globalwebelitesupport@gmail.com</b> and 
                        <span><  FaWhatsapp size={20}/></span> <b> +91 9576502251</b>for any
                            queries.</p>

                    </div>
                    <div className={contactstyle.container_right}>
                        <form className={contactstyle.container_right_form} onSubmit={handleSubmit}>

                            <div className={contactstyle.container_right_form_box}>
                                <label>Name :
                                    <input
                                        type="name"
                                        name="name"
                                        value={formdata.name}
                                        placeholder="Enter Your Full Name"
                                        onChange={handleChange}
                                    />
                                </label>
                            </div>

                            <div className={contactstyle.container_right_form_box}>
                                <label>Email :
                                    <input

                                        type="email"
                                        name="email"
                                        value={formdata.email}
                                        placeholder="Enter Your Full Name"
                                        onChange={handleChange}
                                    />

                                </label>
                            </div>

                            <div className={contactstyle.container_right_form_box}>
                                <label>Mobile :
                                    <input

                                        type="mobile"
                                        name="mobile"
                                        value={formdata.mobile}
                                        placeholder="Enter Your Full Name"
                                        onChange={handleChange}

                                    />
                                </label>
                            </div>

                            <div className={contactstyle.container_right_form_box}>
                                <label> Querry :
                                    <textarea
                                        rows="5"
                                        name="message"
                                        value={formdata.message}
                                        placeholder="Enter Your Message"
                                        onChange={handleChange}
                                    />

                                </label>
                            </div>

                            <div className={contactstyle.container_right_form_box}>
                                <label>
                                    <button type="submit" fdprocessedid="j6vehl">Submit</button>
                                </label>
                            </div>

                        </form>
                    </div>
                </div>





            </section>

            <Footer />
        </>
    )
}

export default page

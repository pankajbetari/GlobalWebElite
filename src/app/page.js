import Image from "next/image";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Homebanner from "./component/Homebanner";
import Intro from "./component/Intro";
import introstyle from "@/app/style/intro.module.css"
import OurService from "./component/OurService";
import Homepagebanner from "./component/Homepagebanner";
import Testimonial from "@/app/component/Testimonial";
import Ourproject from "./component/Ourproject";


export const metadata = {
  title: "Home | Global Web Elite",
  description: "Your Vision, Our Innovation",
};

export default function Home() {
  return (
    <>
      <Header />

      <Homebanner />

      <Intro />

      <OurService />

      <Homepagebanner />

      <Ourproject/>

      <Testimonial />




      <Footer />

    
    </>
  );
}

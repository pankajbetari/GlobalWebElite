"use client"
import { React, useState } from 'react';
import Image from 'next/image'
import Link from 'next/link'
import { CiMenuBurger } from "react-icons/ci";
import { MdOutlineClose } from "react-icons/md";
import navstyle from "@/app/style/header.module.css"
import Mobilemenubar from './Mobilemenubar';

const Header = () => {

  const [isOpen, setIsOpen] = useState(false);


  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <>
      <div className={navstyle.container}>
        <div className={navstyle.image_container}>
          <span>
            <Link href="/">
              <Image src="/logo.png" width={80} height={80} alt='logo' loading="eager" />
            </Link>
          </span>
        </div>


        <div className={navstyle.menubar}>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/About">About</Link>
            </li>
            <li>
              <Link href="/Service">Service</Link>
            </li>
            <li>
              <Link href="/Project">Projects</Link>
            </li>
            <li>
              <Link href="/Contact_Us">Contact Us</Link>
            </li>
          </ul>
        </div>


        <div className={navstyle.btn}>
          <button>
            <Link href="/Contact_Us">
             Get In Touch
            </Link>
          </button>
        </div>

        <div className={navstyle.mobile_menubar}>
          <span onClick={toggleMenu}>

            {isOpen ?
            <MdOutlineClose size={40} />
              :   <CiMenuBurger size={40} />

            }

          </span>


          <div className={`${navstyle.mobile_menubar_container} ${isOpen ? navstyle.mobile_menu_open : ""}`}
          // className={`${headstyle.head_container_mobilemenu_container} ${isOpen? headstyle.mobile_menu_open : ""}`}

          >
            <Mobilemenubar />
          </div>

        </div>



      </div>
    </>
  )
}

export default Header

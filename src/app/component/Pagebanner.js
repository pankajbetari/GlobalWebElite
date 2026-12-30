import React from 'react'
import pagebannerstyle from "@/app/style/pagebaner.module.css"

const Pagebanner = ({ Desc, Title }) => {
  return (
    <>
      <div className={pagebannerstyle.container}>
        <div className={pagebannerstyle.container_bg}>
          <div className={pagebannerstyle.container_bg_head}>
            <span>   {Title}</span>
            <p> {Desc} </p>
          </div>

        </div>
      </div>

    </>
  )
}

export default Pagebanner

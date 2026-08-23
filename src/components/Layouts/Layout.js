import React from 'react'
import moment from "moment";
import css from './Layout.module.css';
import { BiSearch } from "react-icons/bi";

const Layout = () => {
  return (
    <div className={css.container}>
      <div>Sidebar</div>
      <div className={css.dashboard}></div>
        <div className={css.topBaseGradient}>

          <div className="gradient-red"></div>
          <div className="gradient-orange"></div>
          <div className="gradient-blue"></div>

        <div className={css.header}>
          <span>{moment().format("DD/MM/YYYY")}</span>

          <div className={css.searchBar}>
            <BiSearch size={20} />
            <input type="text" placeholder="Enter here"/>

          </div>
          <div className={css.profile}>
            <img src="./profile" alt="profile picture"/>
            <div className={css.details}>
              <span>
                Priyanka Gupta
              </span>
              <span> gupta9998ji@gmail.com</span>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  )
}

export default Layout;
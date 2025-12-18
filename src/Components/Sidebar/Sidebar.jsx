import React, { useState } from 'react'
import './Sidebar.css'
import menu_icon from '../../assets/assets-2/menu_icon.png'
import plus_icon from '../../assets/assets-2/plus_icon.png'
import message_icon from '../../assets/assets-2/message_icon.png'
import question_icon from '../../assets/assets-2/question_icon.png'
import history_icon from '../../assets/assets-2/history_icon.png'
import setting_icon from '../../assets/assets-2/setting_icon.png'
const Sidebar = () => {
    const[extended, setExtended]= useState(false);
  return (
    <div className='sidebar'>
      <div className="top">
        <img src={menu_icon} alt="" className='menu'onClick={()=>setExtended(prev=>!prev)} />
        <div className="new_chat">
            <img src={plus_icon} alt="" />
           { extended?<p>New Chat</p>:null}
        </div>
        { extended?<div className="recent">
            <p className="recent_title">Recent</p>
            <div className="recent-entry">
                <img src={message_icon} alt="" />
                <p>What is react...</p>
            </div>
        </div>: null}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={question_icon} alt="" />
         { extended?<p>Help</p>:null}
        </div>

        <div className="bottom-item recent-entry">
          <img src={history_icon} alt="" />
          {extended?<p>Activity</p>:null}
        </div>

        <div className="bottom-item recent-entry">
          <img src={setting_icon} alt="" />
          {extended?<p>Settings</p>:null}
        </div>
      </div>
    </div>
  )
}

export default Sidebar

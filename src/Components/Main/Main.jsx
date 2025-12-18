import React from 'react'
import './Main.css'
import user_icon from '../../assets/assets-2/user_icon.png'
import compass_icon from '../../assets/assets-2/compass_icon.png'
import bulb_icon from '../../assets/assets-2/bulb_icon.png'
import message_icon from '../../assets/assets-2/message_icon.png'
import code_icon from '../../assets/assets-2/code_icon.png'
import galery_icon from '../../assets/assets-2/gallery_icon.png'
import mic_icon from '../../assets/assets-2/mic_icon.png'
import send_icon from '../../assets/assets-2/send_icon.png'
function Main() {
  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={user_icon} alt="" />
      </div>
      <div className="main-container">
        <div className="greet">
            <p><span>Hello, Arpit</span></p>
            <p>How can I help you Today</p>
        </div>
        <div className="cards">
            <div className="card">
                <p>Suggest beautiful place to see on an upcoming road trip</p>
                <img src={compass_icon} alt="" />
            </div>
            <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={bulb_icon} alt="" />
            </div>
            <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={message_icon} alt="" />
            </div>
            <div className="card">
                <p>Tell me about React js and React native</p>
                <img src={code_icon} alt="" />
            </div>
        </div>
        <div className="main-bottom">
            <div className="search-box">
                <input type='text' placeholder='Enter a prompt here'></input>
                <div>
                    <img src={galery_icon} alt="" />
                    <img src={mic_icon} alt="" />
                    <img src={send_icon} alt="" />
                </div>
            </div>
            <p className="bottom-info">Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps</p>
        </div>
      </div>
    </div>
  )
}

export default Main

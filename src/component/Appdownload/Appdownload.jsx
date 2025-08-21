import React from 'react'
import './appdow.css'
import { Assets } from '../../assets/Assets'
const Appdownload = () => {
  return (
    <div className='app-dow' id='app-dow'>
        <p>Download From Here For Better Experience</p>
        <div className="app-dow-plateform">
            <img src={Assets.play_store}></img>
              <img src={Assets.app_store}></img>
        </div>
      
    </div>
  )
}

export default Appdownload

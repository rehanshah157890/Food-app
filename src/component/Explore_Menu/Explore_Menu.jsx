import React from 'react'
import './explore_menu.css';
import { menu_list } from '../../assets/Assets';

const Explore_Menu = ({Category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore Our Menu</h1>
      <p className='menu-para'>Explore our menu and uncover a world of flavors made to satisfy every craving. From sizzling starters to mouthwatering mains and irresistible desserts, there’s something for everyone. Tap in, scroll through, and let your appetite lead the way.</p>
      <div className="menu-list">
        {
          menu_list.map(
            (item,index)=>{
              return(
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?'All':item.menu_name) }key={index} className="menu-list-items">
                  <img className={Category==item.menu_name?"active":""} src={item.menu_image} alt="" />
                  <p>{item.menu_name}</p>

                </div>
              )
            }
          )
        }
      </div>
    </div>
  )
}

export default Explore_Menu

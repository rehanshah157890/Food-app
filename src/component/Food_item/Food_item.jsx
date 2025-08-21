import React, { useContext} from 'react'
import './fooditem.css'
import { Assets } from '../../assets/Assets'
import { StoreContext } from '../ContextApi/Context-api'
const Food_item = ({id,name,price,description,image}) => {

const {addtoCart,removeCartitem,cartitem}=useContext(StoreContext)

  return (
    <div className='food-item'>
        <div className="food-item-Cimg">
            <img className='food-item-img' src={image} alt="" />
            {
                
              !cartitem[id]
              ? <img className='addbt'onClick={()=>addtoCart(id)} src={Assets.add_icon_white}></img>
              : <div className='add-Conrainer'>
                <img onClick={()=>removeCartitem(id)} src={Assets.remove_icon_red}></img>
                <p>{cartitem[id]}</p>
                <img onClick={()=>addtoCart(id)} src={Assets.add_icon_green}></img>

              </div>
              

            
            }
          
        </div>
        <div className="food-item-info">
            <div className="food-rating">
                <p className='name'>{name}</p>
                <img src={Assets.rating_starts} alt="" />
            </div>
        </div>
       <p className="food-item-des">{description}</p>
       <p className="food-item-price">${price}</p>
      
    </div>
  )
}

export default Food_item

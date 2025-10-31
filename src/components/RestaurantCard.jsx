import { cdnurl } from "../utils/constants";

const RestaurantCard = ({restaurant})=>{
  const {cloudinaryImageId,name,cuisines,avgRating} = restaurant

  
  return(
    <div className='Restaurant-Card-container'>
       <img src={cdnurl+cloudinaryImageId} alt="" />
        <h3>Name:{name}</h3>
        <h3>Cuisines:{cuisines.join(" , ")}</h3>
        <h3>Ratting:{avgRating}</h3>
    </div>
  )
}

export default RestaurantCard;
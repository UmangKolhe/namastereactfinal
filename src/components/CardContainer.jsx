import RestaurantCard from "./RestaurantCard"
import {useState} from "react"
import ResArr from "../utils/constants"


const CardContainer = ()=>{

  const[originalData,setoriginalData]=useState(ResArr)
  console.log(originalData);
  return(
   <div>
    <div><button onClick={()=>{
         setoriginalData(originalData.filter(d=>d.avgRating>4.5))  
      }}>Top rated Hotels</button></div>
     <div className='card-container'>
     {originalData.map(element => <RestaurantCard key={element.id} restaurant = {element} />)}
    </div>
   </div>
  )
}

export default CardContainer

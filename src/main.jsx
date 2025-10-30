import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


const Header = ()=>{
  return (
    <div className='main-header'>
      <div  className='headercontainer'>
         <div className='header-img-container'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3WW0YA72i4jd0nxA2N7OIBAiK3cdWPRto8g&s" alt="" />
       </div>
       <div className='header-links'>
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
       </div>
      </div>
    </div>
  )
}

const RestaurantCard = ({restaurant})=>{
  const {cloudinaryImageId,name,cuisines,avgRating} = restaurant

  
  return(
    <div className='Restaurant-Card-container'>
       <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/"+cloudinaryImageId} alt="" />
        <h3>Name:{name}</h3>
        <h3>Cuisines:{cuisines.join(" , ")}</h3>
        <h3>Ratting:{avgRating}</h3>
    </div>
  )
}

const ResArr=[
  {
    name: "Lazeez Family Restaurant",
    "id": "1220080",
    "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/27/42a1bf3d-0cf8-41dc-bf8a-15acd60c1719_1220080.jpg",
    "cuisines": ["Biryani","Mughlai","North Indian"],
    "avgRating": 4.6,

  } ,
  {
    "id": "110887",
    "name": "New Eagle Restaurant",
    "cloudinaryImageId": "gn2qajmeazmfcyuycfxa",
    "cuisines": ["North Indian","Maharashtrian","South Indian","Thalis","Chinese","Biryani"],
    "avgRating": 4.2,
  },
  {
   "id": "1208582",
   "name": "New Al Hayat Biryani's",
   "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/18/86ecf5c1-79d7-491c-a2f7-a643e38d2fba_1208582.jpg",
   "cuisines": ["Biryani","Mughlai","Hyderabadi","North Indian"],
   "avgRating": 5
  },
  {
    "id": "109855",
    "name": "Raai Jeera Veg & Desi Restaurant",
    "cloudinaryImageId": "bagnqcsjtrowukwnlvyc",
    "cuisines": ["North Indian","Maharashtrian","Chinese","Thalis","Biryani","Beverages"],
    "avgRating": 4.2,
  },
   {
    name: "Lazeez Family Restaurant",
    "id": "1220080",
    "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/27/42a1bf3d-0cf8-41dc-bf8a-15acd60c1719_1220080.jpg",
    "cuisines": ["Biryani","Mughlai","North Indian"],
    "avgRating": 4.6,

  } ,
  {
    "id": "110887",
    "name": "New Eagle Restaurant",
    "cloudinaryImageId": "gn2qajmeazmfcyuycfxa",
    "cuisines": ["North Indian","Maharashtrian","South Indian","Thalis","Chinese","Biryani"],
    "avgRating": 4.2,
  },
  {
   "id": "1208582",
   "name": "New Al Hayat Biryani's",
   "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/18/86ecf5c1-79d7-491c-a2f7-a643e38d2fba_1208582.jpg",
   "cuisines": ["Biryani","Mughlai","Hyderabadi","North Indian"],
   "avgRating": 5
  },
  {
    "id": "109855",
    "name": "Raai Jeera Veg & Desi Restaurant",
    "cloudinaryImageId": "bagnqcsjtrowukwnlvyc",
    "cuisines": ["North Indian","Maharashtrian","Chinese","Thalis","Biryani","Beverages"],
    "avgRating": 4.2,
  }
]

const CardContainer = ()=>{
  return(
    <div className='card-container'>
   {ResArr.map(element => <RestaurantCard key={element.id} restaurant = {element} />)}
    </div>
  )
}

const App = ()=>{
 return (
    <div>
    <Header/>
    <CardContainer/>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

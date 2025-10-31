
import { logourl } from "../utils/constants"

const Header = ()=>{
  return (
    <div className='main-header'>
      <div  className='headercontainer'>
         <div className='header-img-container'>
        <img src={logourl} alt="" />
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

export default Header
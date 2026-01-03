import {Link} from 'react-router-dom'

const Header=()=>{
    return(
        <div className="header">
            <li>
                <Link to="/">Shop</Link>
            </li>
            <li>        
                <Link to="/newarrival">New Arrival</Link>
            </li>
            <li>    
                <Link to="/brand">Brand</Link>
            </li>
            <li>    
                <Link to="/contact">Contact</Link>  
            </li>
            <input type="search" placeholder="Search..."/>
        </div>
    )
}   

export default Header
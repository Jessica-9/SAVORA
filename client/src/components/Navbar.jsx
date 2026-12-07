import {Link} from 'react-router-dom';

function Navbar(){
    return(
         <nav className='navbar'>
            <h2 className='logo'>SAVORA.</h2>

            <div className='nav-links'>
                <Link to="/">Home</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </nav>
    );
       
    
}
export default Navbar;
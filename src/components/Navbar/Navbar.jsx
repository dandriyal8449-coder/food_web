import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { TiThMenu } from "react-icons/ti";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({setShowLogin}) => {
    const [menu, setMenu] = useState("home")
    const [menuOpen, setMenuOpen] = useState(false)

    const {getTotalCartAmount} = useContext(StoreContext)

    return (
        <div className='navbar'>
            <Link to={'/'}><img src={assets.logo} alt="" className='logo' /></Link>

            <ul className='navbar-menu'>
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
                <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</a>
                <a href='#app-download' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>Mobile App</a>
                <a href='#footer' onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>Contact Us</a>
            </ul>
            <div className='navbar-right'>
                <img src={assets.search_icon} alt="" className='sarch-icon' />
                <div className='navbar-search-icon'>
                    <Link to={'/cart'}><img src={assets.basket_icon} className='card-icon' alt="" /></Link>
                    <div className={getTotalCartAmount()===0 ? "" : "dot"}></div>
                </div>
                <button onClick={()=>setShowLogin(true)}>Sign in</button>

                <div className='menu-icon'>
                    {
                        menuOpen ? <IoCloseSharp onClick={() => setMenuOpen(false)} /> : <TiThMenu onClick={() => setMenuOpen(true)} />
                    }
                </div>
            </div>

            {/* Small size navbar menu */}

            {
                menuOpen &&
            <ul className="mobile-menu">
                <Link to='/' onClick={()=>setMenuOpen(!menu)}>Home</Link>
                <a href='#explore-menu' onClick={()=>setMenuOpen(!menu)}>Menu</a>
                <a href='#app-download' onClick={()=>setMenuOpen(!menu)}>Mobile App</a>
                <a href='#footer' onClick={()=>setMenuOpen(!menu)}>Contact Us</a>
            </ul>}

        </div>
    )
}

export default Navbar
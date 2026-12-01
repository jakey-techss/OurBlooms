import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router'
import styles from './NavBar.module.css'
import '../Effects.css'
import Toggle from './toggle/Toggle'
import { ToggleContext } from './toggle/ToggleContext'
import Cart from '../cart/Cart'
import CartProvider from '../cartContext/CartContext.jsx'
import Button from '../button/Button.jsx'

const NavBar = () => {
    const { opened } = useContext(ToggleContext)
    return (
        <>
            <nav className={styles.nav}>
                <div>
                    <Link to='/' className={styles.logo}>Our Blooms</Link>
                </div>
                <div className={styles.linkHolder}>
                    <NavLink to='/' className={styles.navLink}>HOME</NavLink>
                    <NavLink to='/about' className={styles.navLink}>ABOUT</NavLink>
                    <NavLink to='/gallery' className={styles.navLink}>MENU</NavLink>
                    <NavLink to='/auth/signUp' className={styles.navLink}>PROFILE</NavLink>
                    <Cart />
                </div>
                <div className={styles.toggleHolder}>
                    <Toggle />
                </div>
            </nav>
            {opened &&
                <div className={styles.columnNav}>
                    <NavLink to='/' className={styles.navLink}>HOME</NavLink>
                     <NavLink to='/about' className={styles.navLink}>ABOUT</NavLink>
                    <NavLink to='/gallery' className={styles.navLink}>MENU</NavLink>
                    <NavLink to='/auth/signUp' className={styles.navLink}>PROFILE</NavLink>
                    <Cart />
                </div>}
        </>
    )
}

export default NavBar
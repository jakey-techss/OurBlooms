
import React, { useContext } from 'react'
import styles from './ServiceItem.module.css'
import { CartContext } from '../cartContext/CartContext'

const ServiceItem = ({title, img, des, cost}) => {
  const { addToCart, cart } = useContext(CartContext)
  return (
    <div className={styles.item}>
        <div className={styles.textHolder}>
            <h1 className={styles.heading1}>{title}</h1>
            <p className={styles.para1}>{des}</p>
            <button className={styles.button}  onClick={() => { addToCart({title, cost, img}); console.log(cart) }}>Add To Cart</button>
        </div>
        <img src={img} className={styles.img}/>
    </div>
  )
}

export default ServiceItem
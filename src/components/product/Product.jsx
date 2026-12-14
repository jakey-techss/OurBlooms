import React, { useContext } from 'react'
import styles from './Product.module.css'
import { CartContext } from '../cartContext/CartContext'

const Product = ({ title, cost, img }) => {
  const { addToCart, cart } = useContext(CartContext)
  return (
    <div className={styles.productCard}>
      <div className={styles.div}>
        <p className={styles.caption2}>{title}</p>
        <p className={styles.price}>${cost}/Bunch</p>
      </div>
      <img src={img} className={styles.image} />
      <div className={styles.buttonHolder}>
        <button className={styles.addToCart}>Add To Cart</button>
      </div>
      <div className={styles.additionalButton}>
        <button className={styles.buttonNegate}>-</button>
        <input value={0}/>
        <button className={styles.button}>+</button>
      </div>
    </div>
  )
}

export default Product
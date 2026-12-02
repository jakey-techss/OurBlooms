import React from 'react'
import styles from './CheckBox.module.css'
const CheckBox = ({ty, text}) => {
  return (
    <div className={styles.check}>
        <input type='checkbox' name={ty} className={styles.checkMark}/>
        <label className={styles.label}>{text}</label>
    </div>
  )
}

export default CheckBox
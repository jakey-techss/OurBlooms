import React from 'react'
import styles from './CheckBox.module.css'
const CheckBox = ({ty, text, stateVar, updateFunc}) => {
  return (
    <div className={styles.check}>
        <input type='checkbox' name={ty} className={styles.checkMark} value={stateVar} onChange={()=>{
          updateFunc(!stateVar)
        }}/>
        <label className={styles.label}>{text}</label>
    </div>
  )
}

export default CheckBox
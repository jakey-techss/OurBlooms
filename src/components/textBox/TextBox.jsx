import React from 'react'
import styles from './TextBox.module.css'
const TextBox = ({label, title, id, type, isRequired, stateVar, updateFunc}) => {
  return (
    <div className={styles.inputGroup}>
        <label htmlFor={id} className={styles.label}>{label}</label>
        <input type={type} placeholder={title} name={id} required={isRequired} className={styles.input} value={stateVar} onChange={(e)=>{
          updateFunc(e.target.value);
        }}/>
    </div>
  )
}

export default TextBox
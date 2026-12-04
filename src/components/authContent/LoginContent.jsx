import React from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
const LoginContent = () => {
    return (
        <form className={styles.form}>
            <div>
                
                <TextBox label={"EMAIL"} title={"example@example.com"} name={"E"} isRequired={true} />
                <TextBox label={"PASSWORD"} title={"•••••••••••••"} name={"P"} isRequired={true} />
                <div className={styles.bottom}>
                    <CheckBox ty={"RM"} text={"REMEMBER ME"} />
                    <Link to='/auth/forgotPassword' className={styles.link}>FORGOT PASSWORD?</Link>
                </div>
                <div className={styles.buttonHolder}>
                    <Button title={'LOGIN'} />
                </div>
                <div className={styles.buttonHolder}>
                    <Link to='/auth/signUp' className={styles.link}>ALREADY HAVE AN ACCOUNT?</Link>
                </div>
            </div>
        </form>
    )
}

export default LoginContent
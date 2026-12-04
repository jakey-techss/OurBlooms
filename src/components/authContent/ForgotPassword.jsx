import React from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
const ForgotPassword = () => {
    return (
        <form className={styles.form}>
            <div>
                
                <TextBox label={"EMAIL"} title={"example@example.com"} name={"E"} isRequired={true} />
                <TextBox label={"VERIFICATION CODE"} title={"•••••••••••••"} name={"VC"} isRequired={true} />
                <TextBox label={"PASSWORD"} title={"•••••••••••••"} name={"P"} isRequired={true} />
                <TextBox label={"CONFIRM NEW PASSWORD"} title={"•••••••••••••"} name={"CNP"} isRequired={true} />
                <div className={styles.buttonHolder}>
                    <Button title={'RESET PASSWORD'} />
                </div>
                <div className={styles.buttonHolder}>
                    <Link to='/auth/login' className={styles.link}>RETURN TO LOGIN</Link>
                </div>
            </div>
        </form>
    )
}

export default ForgotPassword
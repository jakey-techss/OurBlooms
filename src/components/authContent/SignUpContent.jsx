import React from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
const SignUpContent = () => {
    return (
        <form className={styles.form}>
            <div>
                <div className={styles.break}>
                    <TextBox label={"FIRST NAME"} title={"John"} name={"FN"} isRequired={true} />
                    <TextBox label={"LAST NAME"} title={"Doe"} name={"LN"} isRequired={true} />
                </div>
                <TextBox label={"EMAIL"} title={"example@example.com"} name={"E"} isRequired={true} />
                <TextBox label={"PASSWORD"} title={"•••••••••••••"} name={"P"} isRequired={true} />
                <TextBox label={"CONFIRM PASSWORD"} title={"•••••••••••••"} name={"CP"} isRequired={true} />
                <div className={styles.bottom}>
                    <CheckBox ty={"TandC"} text={"AGREE TO TERMS AND CONDITIONS"} />
                    <Link to='/auth/login' className={styles.link}>LOGIN INSTEAD?</Link>
                </div>
                <div className={styles.buttonHolder}>
                    <Button title={'SIGN UP'} />
                </div>
            </div>
        </form>
    )
}

export default SignUpContent
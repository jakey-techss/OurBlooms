import { React, useEffect, useState } from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
import { signUp } from '../../services/auth'

const SignUpContent = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [checkBox, setBox] = useState(false);
    const [error, setError] = useState(null);

    return (
        <form className={styles.form} onSubmit={(e) => {
            e.preventDefault()
            setError(signUp(email, firstName, lastName, password, confirmPassword, checkBox))
        }}>
            <div>
                <div className={styles.break}>
                    <TextBox label={"FIRST NAME"} title={"John"} name={"FN"} isRequired={false} stateVar={firstName} updateFunc={setFirstName} />
                    <TextBox label={"LAST NAME"} title={"Doe"} name={"LN"} isRequired={false} stateVar={lastName} updateFunc={setLastName} />
                </div>
                <TextBox label={"EMAIL"} title={"example@example.com"} name={"E"} isRequired={false} stateVar={email} type={"email"} updateFunc={setEmail} />
                <TextBox label={"PASSWORD"} title={"•••••••••••••"} name={"P"} isRequired={false} stateVar={password} type={"password"} updateFunc={setPassword} />
                <TextBox label={"CONFIRM PASSWORD"} title={"•••••••••••••"} name={"CP"} isRequired={false} stateVar={confirmPassword} type={"password"} updateFunc={setConfirmPassword} />
                <div className={styles.bottom}>
                    <CheckBox ty={"TandC"} text={"AGREE TO TERMS AND CONDITIONS"} stateVar={checkBox} updateFunc={setBox} />
                    <Link to='/auth/login' className={styles.link}>LOGIN INSTEAD?</Link>
                </div>
                <div>
                    {!error ??
                        <div className={styles.error}>
                            <p className={styles.errorMessage}>{error}</p>
                        </div>
                    }
                </div>
                <div className={styles.buttonHolder}>
                    <Button title={'SIGN UP'} />
                </div>
            </div>
        </form>
    )
}

export default SignUpContent
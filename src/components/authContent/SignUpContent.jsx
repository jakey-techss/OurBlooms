import { React, useEffect, useState } from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
import { signUp } from '../../services/auth'
import { supabase } from '../../supabaseClient'
import { useContext } from 'react'
import { UserContext } from '../../services/UserContext'

const SignUpContent = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [checkBox, setBox] = useState(false);
    const [error, setError] = useState(null);

    const { setUser } = useContext(UserContext)
    
    return (
        <form className={styles.form} onSubmit={async (e) => {
            e.preventDefault()
            setError(await signUp(email, firstName, lastName, password, confirmPassword, checkBox))
            if(error != null){
                return
            }
            if (error === null) {
                const { data: { session }, sessionErrorMessage } = await supabase.auth.getSession()
                if (sessionErrorMessage) {
                    setError(sessionErrorMessage.message)
                }
                
                setUser(session.user)
            }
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
                    {error != null ?
                        <div className={styles.error}>
                            <p className={styles.errorMessage}>{error}</p>
                        </div>
                        :
                        <div></div>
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
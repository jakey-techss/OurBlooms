import { React, useState, useContext } from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
import { UserContext } from '../../services/UserContext'
import { supabase } from '../../supabaseClient'
import { login } from '../../services/auth'
const LoginContent = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [checkBox, setBox] = useState(false);
    const [error, setError] = useState(null);

    const { setUser } = useContext(UserContext)
    return (
        <form className={styles.form} onSubmit={async (e) => {
                    e.preventDefault()
                    setError(login(email, password, checkBox))
                    if (error === null) {
                        const { data: { session }, sessionErrorMessage } = await supabase.auth.getSession()
                        if (sessionErrorMessage) {
                            return sessionErrorMessage.message
                        }
                        
                        setUser(session.user)
                    }
                }}>
            <div>

                <TextBox label={"EMAIL"} title={"example@example.com"} name={"E"} isRequired={false} stateVar={email} updateFunc={setEmail} />
                <TextBox label={"PASSWORD"} title={"•••••••••••••"} name={"P"} isRequired={false} stateVar={password} updateFunc={setPassword} type={"password"}/>
                <div className={styles.bottom}>
                    <CheckBox ty={"RM"} text={"REMEMBER ME"} stateVar={checkBox} updateFunc={setBox} />
                    <Link to='/auth/forgotPassword' className={styles.link}>FORGOT PASSWORD?</Link>
                </div>
                <div className={styles.buttonHolder}>
                    <Button title={'LOGIN'} />
                </div>
                <div>
                    {!error ??
                        <div className={styles.error}>
                            <p className={styles.errorMessage}>{error}</p>
                        </div>
                    }
                </div>
                <div className={styles.buttonHolder}>
                    <Link to='/auth/signUp' className={styles.link}>DON'T HAVE AN ACCOUNT?</Link>
                </div>
            </div>
        </form>
    )
}

export default LoginContent
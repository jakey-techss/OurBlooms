import { React, useState } from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
import { supabase } from '../../supabaseClient'
import { login } from '../../services/auth'
const ForgotPassword = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState('');

    return (
        <form className={styles.form} onSubmit={async (e) => {
            e.preventDefault()
            const { data, error } = await supabase.auth.resetPasswordForEmail(
                email,
                { redirectTo: 'http://localhost:5173/auth/newPassword' }
            );
            if (error) {
                setError(error.message)
                return
            }
        }
        }>
            <div>

                <TextBox label={"EMAIL"} title={"example@example.com"} name={"E"} isRequired={true} stateVar={email} updateFunc={setEmail} />
                <div>
                    {error != null && error.length > 0 ?
                        <div className={styles.error}>
                            <p className={styles.errorMessage}>{error}</p>
                        </div> :
                        <div></div>
                    }
                </div>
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
import { React, useEffect, useState } from 'react'
import TextBox from '../textBox/TextBox'
import styles from './SignUpContent.module.css'
import CheckBox from '../checkBox/CheckBox'
import { Link } from 'react-router'
import Button from '../button/Button'
import { supabase } from '../../supabaseClient'
import { login } from '../../services/auth'
const ResetPassword = () => {
    const [newPassword, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState('');

    return (
        <form className={styles.form} onSubmit={async (e) => {
            e.preventDefault();
            if (newPassword.length < 8) {
                setError("Password must be more than 8 characters long");
                return
            }
            if (/\d/.test(newPassword) == false) {
                setError("Password must contain a number")
                return
            }
            if (/[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;]/.test(newPassword) == false) {
                setError("Password must contain a special character")
                return
            }
            if (/[A-Z]/.test(newPassword) == false) {
                setError("Password must contain an uppercase letter")
                return
            }
            if (/[a-z]/.test(newPassword) == false) {
                setError("Password must contain a lowercase letter")
                return
            }
            if (newPassword.trim() != confirmPassword.trim()) {
                setError("Passwords do not match")
                return
            }
            const { data, error: supabaseError } = await supabase.auth.updateUser({
                password: newPassword
              });
            
              if (supabaseError) {
                return setError(supabaseError.message);
              }
            
              // Optional: redirect or show success
              alert("Password updated successfully!");
        }
        }>
            <div>

                <TextBox label={"PASSWORD"} title={"•••••••••••••"} name={"P"} isRequired={false} stateVar={newPassword} type={"password"} updateFunc={setPassword} />
                <TextBox label={"CONFIRM PASSWORD"} title={"•••••••••••••"} name={"CP"} isRequired={false} stateVar={confirmPassword} type={"password"} updateFunc={setConfirmPassword} />
                <div>
                    {error != null && error.length > 0 ?
                        <div className={styles.error}>
                            <p className={styles.errorMessage}>{error}</p>
                        </div> :
                        <div></div>
                    }
                </div>
                <div className={styles.buttonHolder}>
                    <Button title={'CHANGE PASSWORD'} />
                </div>
            </div>
        </form>
    )
}

export default ResetPassword
import React, { useContext } from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from '../../pages/Pages.module.css'
import pageStyling from './Auth.module.css'
import { UserContext } from '../../services/UserContext'
import UserProfile from '../../components/authContent/UserProfile'
import { supabase } from '../../supabaseClient'

const Auth = ({ title, image, content }) => {
    const { user, setUser } = useContext(UserContext)

    async function checkSession() {
        const { data: { session }, sessionErrorMessage } = await supabase.auth.getSession()
        if (sessionErrorMessage) {
            setError(sessionErrorMessage.message)
            return
        }
        if (session != null) {
            setUser(session.user)
        }
    }
    if (user == null) {
        checkSession()
    }
    return (
        <div className={styles.body}>
            <ToggleProvider>
                <NavBar />
            </ToggleProvider>
            {user == null ?
                <div className={pageStyling.authContent}>
                    <div style={{ backgroundImage: `url(${image})` }} className={pageStyling.left}></div>
                    <div className={pageStyling.right}>
                        <div className={pageStyling.rightContent}>
                            <h1 className={pageStyling.title}>{title.toUpperCase()}</h1>
                            {content}
                        </div>
                    </div>
                </div> :
                <UserProfile />
            }
        </div>
    )

}

export default Auth
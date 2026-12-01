import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from '../../pages/Pages.module.css'
import pageStyling from './Auth.module.css'
const Auth = ({ title, image, content, buttonTitle }) => {
    return (
        <div className={styles.body}>
            <ToggleProvider>
                <NavBar />
            </ToggleProvider>
            <div className={pageStyling.authContent}>
            {content}
            </div>
        </div>
    )

}

export default Auth
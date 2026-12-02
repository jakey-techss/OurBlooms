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
                <div style={{ backgroundImage: `url(${image})` }} className={pageStyling.left}></div>
                <div className={pageStyling.right}>
                    <div className={pageStyling.rightContent}>
                        <h1 className={pageStyling.title}>{title.toUpperCase()}</h1>
                        {content}
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Auth
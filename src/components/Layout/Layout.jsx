import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import * as SC from './layout.styled'

export const Layout = () => {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo(0,0)
    }, [pathname])
    return <>
        <Header />
        <SC.mainStyles><Outlet /></SC.mainStyles>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={2500} hideProgressBar theme="dark" />
    </>
}

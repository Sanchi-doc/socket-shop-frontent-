import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import * as SC from './layout.styled'

export const Layout = () => {
    return <>
        <Header />
        <SC.mainStyles><Outlet /></SC.mainStyles>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={2500} hideProgressBar theme="dark" />
    </>
}

import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch, FiUser, FiShoppingBag, FiLogOut } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux"
import { getBasket } from "../../redux/basket/basketReduser";
import { MainNav } from "../MainNav/MainNav"
import { AuthNav } from "../authNav/authNav"
import { useAuth } from "../../hooks/useAuth"
import { logout } from "../../redux/auth/authOperations"
import * as SC from './header.styled'

export const Header = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const [query, setQuery] = useState(searchParams.get('q') ?? '')
    const { isLoggedIn } = useAuth()
    const basketLength = useSelector(getBasket).length

    const handleLogout = async () => {
        await dispatch(logout())
    }

    const handleSearch = (event) => {
        event.preventDefault()
        const q = query.trim()
        if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
    }

    return <SC.HeaderStyle>
        <SC.TopRowStyled>
            <SC.LogoStyled to='/' aria-label='Socket Market — home'>
                <span>socket</span><em>market</em>
            </SC.LogoStyled>

            <SC.SearchFormStyled role="search" onSubmit={handleSearch}>
                <label htmlFor="site-search" className="sr-only">Search</label>
                <input
                    id="site-search"
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search for items, brands or categories"
                />
                <button type="submit" aria-label="Search"><FiSearch /></button>
            </SC.SearchFormStyled>

            <SC.ActionsStyled>
                {!isLoggedIn && <AuthNav />}
                {isLoggedIn && <SC.IconLinkStyled to='/cabinet' aria-label='My account' title='My account'><FiUser /></SC.IconLinkStyled>}
                <SC.IconLinkStyled to='/basket' aria-label={`Cart, ${basketLength} items`} title='Cart'>
                    <FiShoppingBag />
                    {basketLength > 0 && <SC.BadgeStyled>{basketLength}</SC.BadgeStyled>}
                </SC.IconLinkStyled>
                {isLoggedIn && <SC.IconButtonStyled onClick={handleLogout} type="button" aria-label="Log out" title="Log out"><FiLogOut /></SC.IconButtonStyled>}
            </SC.ActionsStyled>
        </SC.TopRowStyled>
        <MainNav />
    </SC.HeaderStyle>
}

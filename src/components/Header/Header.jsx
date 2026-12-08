import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch, FiUser, FiShoppingBag, FiLogOut } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux"
import { getBasket } from "../../redux/basket/basketReduser";
import { MainNav } from "../MainNav/MainNav"
import { AuthNav } from "../authNav/authNav"
import { useAuth } from "../../hooks/useAuth"
import { logout } from "../../redux/auth/authOperations"
import * as SC from './header.styled'
import { useSearchProductsQuery } from "../../redux/products/productsOperation";

export const Header = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const [query, setQuery] = useState(searchParams.get('q') ?? '')
    const { isLoggedIn } = useAuth()
    const basketLength = useSelector(getBasket).length
    const [isSearchFocused, setIsSearchFocused] = useState(false)
    const normalizedQuery = query.trim()
    const {
        data: products = [],
        isFetching: isSuggestionsFetching,
        isError: isSuggestionsError
    } =
    useSearchProductsQuery(normalizedQuery, {
        skip: normalizedQuery.length < 2
    })

    const handleLogout = async () => {
        await dispatch(logout())
        navigate('/login', { replace: true })
    }

    const handleSearch = (event) => {
        event.preventDefault()
        const q = query.trim()
        if (q) {
            setIsSearchFocused(false)
            navigate(`/search?q=${encodeURIComponent(q)}`)
        }
    }

    return <SC.HeaderStyle>
        <SC.TopRowStyled>
            <SC.LogoStyled to='/' aria-label='Nuvio — home'>
                <span>Nuvio</span>
            </SC.LogoStyled>

            <SC.SearchWrapStyled
                onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsSearchFocused(false)
                    }
                }}
            >
                <SC.SearchFormStyled role="search" onSubmit={handleSearch}>
                    <label htmlFor="site-search" className="sr-only">Search</label>
                    <input
                        id="site-search"
                        type="search"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onFocus={() => setIsSearchFocused(true)}
                        placeholder="Search for items, brands or categories"
                    />
                    <button type="submit" aria-label="Search"><FiSearch /></button>
                </SC.SearchFormStyled>

                {isSearchFocused && normalizedQuery.length >= 2 && (
                    <SC.SearchDropdownStyled>
                        {isSuggestionsFetching ? (
                            <p>Searching items…</p>
                        ) : isSuggestionsError ? (
                            <p>Could not load suggestions.</p>
                        ) : products.length === 0 ? (
                            <p>No products found.</p>
                        ) : (
                            <ul>
                                {products.slice(0, 5).map(product => (
                                    <li key={product.id}>
                                        <Link
                                            to={`/details/${product.id}`}
                                            onClick={() => setIsSearchFocused(false)}
                                        >
                                            <img src={product.image} alt="" />
                                            <span>{product.title}</span>
                                            <strong>${product.price.toFixed(2)}</strong>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </SC.SearchDropdownStyled>
                )}
            </SC.SearchWrapStyled>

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

import { NavLink } from 'react-router-dom'
import { useGetCategoriesQuery } from '../../redux/products/productsOperation'
import { useAuth } from '../../hooks/useAuth'
import * as SC from './footer.styled'

export const Footer = () => {
  const { data } = useGetCategoriesQuery()
  const { isLoggedIn } = useAuth()
  const categories = data?.data ?? []

  return <SC.FooterStyle>
    <SC.ColumnsStyled>
      <SC.BrandStyled>
        <NavLink to='/' aria-label='Socket Market — home'><span>socket</span><em>market</em></NavLink>
        <p>Everything you need, in one place. Clothes, accessories and electronics — picked, priced and delivered without the hassle.</p>
      </SC.BrandStyled>

      <SC.ColumnStyled>
        <h3>Shop</h3>
        {categories.map(({ _id, category }) =>
          <SC.NavStyle key={_id} to={`/category/${category}`}>{category}</SC.NavStyle>)}
      </SC.ColumnStyled>

      <SC.ColumnStyled>
        <h3>Account</h3>
        {isLoggedIn
          ? <SC.NavStyle to='/cabinet'>My cabinet</SC.NavStyle>
          : <>
            <SC.NavStyle to='/login'>Sign in</SC.NavStyle>
            <SC.NavStyle to='/register'>Create account</SC.NavStyle>
          </>}
        <SC.NavStyle to='/basket'>Cart</SC.NavStyle>
      </SC.ColumnStyled>

      <SC.ColumnStyled>
        <h3>Company</h3>
        <SC.NavStyle to='/about'>About us</SC.NavStyle>
        <SC.NavStyle to='/privacy-policy'>Privacy policy</SC.NavStyle>
      </SC.ColumnStyled>
    </SC.ColumnsStyled>

    <SC.BottomStyled>
      <p>© {new Date().getFullYear()} Socket Market · Made by Oleksandr Babichenko</p>
      <nav>
        <SC.NavStyle to='/about'>About</SC.NavStyle>
        <SC.NavStyle to='/privacy-policy'>Privacy</SC.NavStyle>
      </nav>
    </SC.BottomStyled>
  </SC.FooterStyle>
}

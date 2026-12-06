import { useGetCategoriesQuery } from '../../redux/products/productsOperation';
import * as SC from './mainNav.styled'

export const MainNav = () => {
    const { data } = useGetCategoriesQuery()

    return <SC.NavStyled aria-label="Categories">
        <SC.NavList>
            <li>
                <SC.HomeStyled to='/' end>Home</SC.HomeStyled>
            </li>
            {data?.data.map(({ _id, category }) =>
                <li key={_id}>
                    <SC.CategoryStyle to={`/category/${category}`}>{category}</SC.CategoryStyle>
                </li>)}
        </SC.NavList>
    </SC.NavStyled>
}

import { FiArrowRight, FiSearch, FiShield, FiCreditCard, FiTruck } from 'react-icons/fi'
import { useGetCategoriesQuery, useGetPopularProductsQuery } from '../../redux/products/productsOperation'
import { useAuth } from '../../hooks/useAuth'
import { ProductListItem } from '../../components/ProductListItem/ProductListItem'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { ulStyled as ProductGrid } from '../Categories/category.styled'
import * as SC from './home.styled'

const trending = ['phone', 'watch', 'shirt', 'dress', 'sunglasses', 'laptop']

const perks = [
    { icon: <FiShield />, title: 'Buyer protection', text: "Refund if the item isn't as described" },
    { icon: <FiCreditCard />, title: 'Secure payment', text: 'Your data stays encrypted' },
    { icon: <FiTruck />, title: 'Free delivery', text: 'On every order over $50' },
]

export const Home = () => {
    const { data } = useGetCategoriesQuery()
    const { data: popular = [] } = useGetPopularProductsQuery(10)
    const { isLoggedIn } = useAuth()
    const categories = data?.data ?? []
    const [first, second] = categories

    return <>
        <SC.HeroGridStyled>
            <SC.HeroStyled>
                <SC.PillStyled>New &amp; trending · clothes, accessories, electronics</SC.PillStyled>
                <SC.HeroTitleStyled>
                    Buy what you <em>love.</em><br />Find what you <em>need.</em>
                </SC.HeroTitleStyled>
                <SC.HeroButtonsStyled>
                    <SC.LightButtonStyled to={first ? `/category/${first.category}` : '/'}>
                        Start shopping <FiArrowRight />
                    </SC.LightButtonStyled>
                    {isLoggedIn
                        ? <SC.OutlineButtonStyled to='/basket'>My cart</SC.OutlineButtonStyled>
                        : <SC.OutlineButtonStyled to='/register'>Create account</SC.OutlineButtonStyled>}
                </SC.HeroButtonsStyled>
            </SC.HeroStyled>

            <SC.SideTilesStyled>
                <SC.AccentTileStyled href='#top-rated'>
                    <span>Loved by buyers</span>
                    <strong>Top <em>rated</em></strong>
                    <span>Browse <FiArrowRight /></span>
                </SC.AccentTileStyled>
                {second && <SC.PhotoTileStyled to={`/category/${second.category}`}>
                    {second.image && <img src={second.image} alt="" />}
                    <strong>{second.category}</strong>
                    <span>Fresh picks every week</span>
                </SC.PhotoTileStyled>}
            </SC.SideTilesStyled>
        </SC.HeroGridStyled>

        <SC.TrendingStyled aria-label="Trending searches">
            <span>Trending:</span>
            {trending.map(term =>
                <SC.ChipStyled key={term} to={`/search?q=${term}`}><FiSearch />{term}</SC.ChipStyled>)}
        </SC.TrendingStyled>

        <SC.NavWrap>
            <SC.SectionHeadStyled>
                <h2>Shop by <em>category</em></h2>
            </SC.SectionHeadStyled>
            <SC.UlHomeStyled>
                {categories.map(({ _id, category, image }) =>
                    <ProductListItem key={_id} id={_id} category={category} img={image} />)}
            </SC.UlHomeStyled>
        </SC.NavWrap>

        {popular.length > 0 && <SC.NavWrap id="top-rated">
            <SC.SectionHeadStyled>
                <h2>Top <em>rated</em></h2>
                {first && <SC.ViewAllStyled to={`/category/${first.category}`}>See all <FiArrowRight /></SC.ViewAllStyled>}
            </SC.SectionHeadStyled>
            <ProductGrid>
                {popular.map(product => <ProductCard key={product.id} {...product} />)}
            </ProductGrid>
        </SC.NavWrap>}

        <SC.PerksStyled>
            {perks.map(({ icon, title, text }) => <li key={title}>
                {icon}
                <span><strong>{title}</strong>{text}</span>
            </li>)}
        </SC.PerksStyled>
    </>
}

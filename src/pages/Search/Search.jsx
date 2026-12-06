import { useSearchParams } from "react-router-dom";
import { useSearchProductsQuery } from "../../redux/products/productsOperation";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { Breadcrumbs } from "../../components/Breadcrumbs/Breadcrumbs";
import * as SC from "../Categories/category.styled"

export const Search = () => {
    const [searchParams] = useSearchParams()
    const q = searchParams.get('q')?.trim() ?? ''
    const { data: products = [], isFetching } = useSearchProductsQuery(q, { skip: !q })

    return <section>
        <Breadcrumbs items={[{ label: 'Search' }]} />
        <SC.HeadStyled>
            <SC.PageTitleStyled>{q ? <>Results for <em>“{q}”</em></> : 'Search'}</SC.PageTitleStyled>
            {q && !isFetching && <SC.CountStyled>{products.length} items</SC.CountStyled>}
        </SC.HeadStyled>
        {!q && <SC.EmptyStyled>Type something in the search bar to find products.</SC.EmptyStyled>}
        {isFetching && <SC.EmptyStyled>Searching…</SC.EmptyStyled>}
        {q && !isFetching && products.length === 0 && <SC.EmptyStyled>Nothing found for “{q}”. Try another word.</SC.EmptyStyled>}
        {!isFetching && <SC.ulStyled>
            {products.map(product => <ProductCard key={product.id} {...product} />)}
        </SC.ulStyled>}
    </section>
}

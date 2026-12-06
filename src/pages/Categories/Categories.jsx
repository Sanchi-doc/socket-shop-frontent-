import { useParams } from "react-router-dom";
import { useGetProductsCategoryQuery } from "../../redux/products/productsOperation"
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { Breadcrumbs } from "../../components/Breadcrumbs/Breadcrumbs";
import * as SC from "./category.styled"

export const Categories = () => {
   const { category } = useParams()
   const { data, isLoading } = useGetProductsCategoryQuery(category)
   const products = data?.products ?? []

   return <section>
      <Breadcrumbs items={[{ label: 'Catalog' }, { label: category }]} />
      <SC.HeadStyled>
         <SC.PageTitleStyled>{category}</SC.PageTitleStyled>
         {!isLoading && <SC.CountStyled>{products.length} products</SC.CountStyled>}
      </SC.HeadStyled>
      {isLoading && <SC.EmptyStyled>Loading…</SC.EmptyStyled>}
      {!isLoading && products.length === 0 && <SC.EmptyStyled>No products in this category yet.</SC.EmptyStyled>}
      <SC.ulStyled>
         {products.map(product => <ProductCard key={product.id} {...product} />)}
      </SC.ulStyled>
   </section>
}

import { FaStar } from "react-icons/fa";
import * as SC from "../../pages/Categories/category.styled"

export const ProductCard = ({ id, title, image, price, rating, discountPercentage, brand, category }) => {
    const hasDiscount = discountPercentage >= 5
    const oldPrice = hasDiscount ? price / (1 - discountPercentage / 100) : null
    const isTopRated = rating >= 4.5

    return <SC.LiStyled>
        <SC.navLinkImgStyled to={`/details/${id}`}>
            <SC.ImageBoxStyled>
                <SC.ImagesProductStyled src={image} alt={title} loading="lazy" />
                {hasDiscount && <SC.BadgeStyled>-{Math.round(discountPercentage)}%</SC.BadgeStyled>}
                {!hasDiscount && isTopRated && <SC.BadgeStyled $soft>Top rated</SC.BadgeStyled>}
            </SC.ImageBoxStyled>
            <SC.InfoStyled>
                <SC.PriceStyled>
                    ${price}
                    {oldPrice && <s>${oldPrice.toFixed(2)}</s>}
                </SC.PriceStyled>
                <SC.titleStyled>{title}</SC.titleStyled>
                <SC.MetaStyled>
                    {rating && <span><FaStar /> {rating.toFixed(1)}</span>}
                    <span>{brand ?? category}</span>
                </SC.MetaStyled>
            </SC.InfoStyled>
        </SC.navLinkImgStyled>
    </SC.LiStyled>
}

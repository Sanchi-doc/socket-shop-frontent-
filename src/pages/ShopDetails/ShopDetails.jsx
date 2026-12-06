import { useState } from "react"
import { useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { FaStar } from "react-icons/fa"
import { FiShield, FiTruck, FiRotateCcw } from "react-icons/fi"
import { getBasket, addToBasket } from "../../redux/basket/basketReduser"
import { useGetSingleProductQuery } from "../../redux/products/productsOperation"
import { Breadcrumbs } from "../../components/Breadcrumbs/Breadcrumbs"
import * as SC from './Details.styled'

/* "Mens Cotton Jacket" → ["Mens Cotton", "Jacket"] so the last word can be italic */
const splitTitle = (title = '') => {
    const words = title.trim().split(' ')
    if (words.length < 2) return ['', title]
    return [words.slice(0, -1).join(' '), words.at(-1)]
}

export const ShopDetails = () => {
    const { id } = useParams()
    const { data, isLoading } = useGetSingleProductQuery(id)
    const [activeImage, setActiveImage] = useState(null)
    const dispatch = useDispatch()
    const basket = useSelector(getBasket)
    const isInBasket = basket.some(product => product.id === data?.id)

    const handleBuy = () => {
        if (!data || isInBasket) return
        const isInStorage = JSON.parse(localStorage.getItem('basket')) ?? []
        const productToBuy = {
            id: data.id,
            title: data.title,
            image: data.image,
            price: data.price,
            count: 1,
            category: data.category
        }
        dispatch(addToBasket(productToBuy))
        localStorage.setItem('basket', JSON.stringify([...isInStorage, productToBuy]))
        toast.success('Added to cart')
    }

    if (isLoading) return <SC.LoadingStyled>Loading…</SC.LoadingStyled>
    if (!data) return <SC.LoadingStyled>Product not found.</SC.LoadingStyled>

    const images = data.images?.length ? data.images : [data.image]
    const mainImage = activeImage?.id === id ? activeImage.src : images[0]
    const [titleStart, titleEnd] = splitTitle(data.title)
    const hasDiscount = data.discountPercentage >= 5
    const oldPrice = hasDiscount ? data.price / (1 - data.discountPercentage / 100) : null

    return <>
        <Breadcrumbs items={[
            { label: data.category, to: `/category/${data.category}` },
            { label: data.title },
        ]} />
        <SC.divAboutStyled>
            <SC.GalleryStyled>
                {images.length > 1 && <SC.ThumbsStyled>
                    {images.slice(0, 5).map((src, index) =>
                        <SC.ThumbStyled
                            key={src}
                            type="button"
                            $active={src === mainImage}
                            onClick={() => setActiveImage({ id, src })}
                            aria-label={`Photo ${index + 1}`}
                        >
                            <img src={src} alt="" />
                        </SC.ThumbStyled>)}
                </SC.ThumbsStyled>}
                <SC.MainImageStyled>
                    <SC.imgStyled src={mainImage} alt={data.title} />
                    {data.stock > 0 && data.stock < 10 && <SC.StockStyled>Only {data.stock} left</SC.StockStyled>}
                </SC.MainImageStyled>
            </SC.GalleryStyled>

            <SC.PanelStyled>
                <SC.CardStyled>
                    <SC.h2Styled>{titleStart} <em>{titleEnd}</em></SC.h2Styled>

                    <SC.ChipsStyled>
                        <span><FaStar /> {data.rating?.toFixed(1)} · {data.reviews?.length ?? 0} reviews</span>
                        {data.brand && <span>{data.brand}</span>}
                        <span>{data.category}</span>
                    </SC.ChipsStyled>

                    <SC.PriceStyled>
                        ${data.price}
                        {oldPrice && <s>${oldPrice.toFixed(2)}</s>}
                        {hasDiscount && <span>-{Math.round(data.discountPercentage)}%</span>}
                    </SC.PriceStyled>

                    <SC.buttonStyled type="button" onClick={handleBuy} disabled={isInBasket}>
                        {isInBasket ? 'In your cart' : 'Add to cart'}
                    </SC.buttonStyled>

                    <SC.InfoBoxStyled>
                        <FiShield />
                        <span><strong>Buyer protection.</strong> Get a refund if the item isn't as described.</span>
                    </SC.InfoBoxStyled>
                </SC.CardStyled>

                <SC.CardStyled>
                    <h3>Description</h3>
                    <SC.DescriptionStyled>{data.description}</SC.DescriptionStyled>
                    <SC.FactsStyled>
                        {data.shippingInformation && <li><FiTruck /> {data.shippingInformation}</li>}
                        {data.returnPolicy && <li><FiRotateCcw /> {data.returnPolicy}</li>}
                    </SC.FactsStyled>
                </SC.CardStyled>
            </SC.PanelStyled>
        </SC.divAboutStyled>
    </>
}

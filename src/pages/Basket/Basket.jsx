import { useState } from "react"
import { useSelector } from "react-redux"
import { toast } from "react-toastify"
import { getBasket } from "../../redux/basket/basketReduser"
import { BasketListItem } from '../../components/BasketListItem/BasketListItem'
import * as SC from './basket.styled'

const FREE_SHIPPING_FROM = 50
const SHIPPING_PRICE = 4.99

const countTotal = items => items.reduce((acc, item) => acc + item.price * item.count, 0)

export const Basket = () => {
    const [basket] = useState(() => JSON.parse(localStorage.getItem('basket')) ?? [])
    const [totalPrice, setTotalPrice] = useState(() => countTotal(basket))
    const itemsCount = useSelector(getBasket).length

    const shipping = totalPrice === 0 || totalPrice >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PRICE
    const total = totalPrice + shipping

    if (itemsCount === 0) {
        return <SC.EmptyStyled>
            <h1>Your cart is empty</h1>
            <p>Looks like you haven't added anything yet.</p>
            <SC.LinkButtonStyled to="/">Continue shopping</SC.LinkButtonStyled>
        </SC.EmptyStyled>
    }

    return <>
        <SC.TitleStyled>Shopping cart <span>· {itemsCount}</span></SC.TitleStyled>
        <SC.GridStyled>
            <SC.ListStyled>
                {basket.map(({ id, title, image, price, count }) =>
                    <BasketListItem key={id} id={id} title={title} image={image} price={price} count={count} getTotalPrice={setTotalPrice} />)}
            </SC.ListStyled>
            <SC.SummaryStyled>
                <h2>Order summary</h2>
                <SC.RowStyled><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></SC.RowStyled>
                <SC.RowStyled><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping}`}</span></SC.RowStyled>
                <SC.TotalStyled><span>Total</span><span>${total.toFixed(2)}</span></SC.TotalStyled>
                <SC.CheckoutStyled type="button" onClick={() => toast.info('Checkout is coming soon')}>Checkout</SC.CheckoutStyled>
                {shipping > 0 && <SC.HintStyled>Add ${(FREE_SHIPPING_FROM - totalPrice).toFixed(2)} more for free shipping</SC.HintStyled>}
            </SC.SummaryStyled>
        </SC.GridStyled>
    </>
}

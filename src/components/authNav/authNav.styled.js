import styled from 'styled-components'
import { NavLink } from 'react-router-dom'

export const ListStyled = styled.ul`
   display: flex;
   align-items: center;
   gap: 6px;
   margin: 0 6px 0 0;
   padding: 0;
   list-style: none;
   font-size: 14px;
   font-weight: 700;
`

/* Login = text link, Register = outlined button (like "Sell" in the mockup) */
export const LinkStyled = styled(NavLink)`
   height: 44px;
   padding: 0 14px;
   border: 1.5px solid transparent;
   border-radius: 12px;
   display: inline-flex;
   align-items: center;
   gap: 6px;
   color: var(--ink);
   text-decoration: none;
   transition: background 0.2s var(--ease), border-color 0.2s var(--ease);

   &:hover {
      background: var(--soft);
   }

   li:last-child & {
      padding: 0 16px;
      border-color: var(--ink);
   }

   li:last-child &:hover {
      background: var(--ink);
      color: #fff;
   }

   svg {
      font-size: 18px;
   }
`

export const TextStyled = styled.p`
   margin: 0;
`

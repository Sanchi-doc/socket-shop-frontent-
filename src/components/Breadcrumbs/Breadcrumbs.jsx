import { NavLink } from "react-router-dom"
import * as SC from "./breadcrumbs.styled"

export const Breadcrumbs = ({ items }) => {
    return <SC.NavStyled aria-label="Breadcrumbs">
        <NavLink to="/" end>Home</NavLink>
        {items.map(({ label, to }) => <span key={label}>
            <SC.SepStyled>/</SC.SepStyled>
            {to ? <NavLink to={to} end>{label}</NavLink> : <SC.CurrentStyled>{label}</SC.CurrentStyled>}
        </span>)}
    </SC.NavStyled>
}

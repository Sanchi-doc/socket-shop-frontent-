import data from "../../data/authNav.json"
import { NavLink } from "react-router-dom"
import * as SC from './authNav.styled'
import { AiOutlineLogin, AiOutlineUserAdd} from "react-icons/ai";

const icons = {
    login: <AiOutlineLogin/>,
    register: <AiOutlineUserAdd/>
}
export const AuthNav = () => {
    return <SC.ListStyled> {data.map(({id, href, text, icon})=>
        <li key={id}>
            <SC.LinkStyled to={href}>
            {icons[icon]}
            <SC.TextStyled>{text}</SC.TextStyled>
        </SC.LinkStyled></li>)}
        
    </SC.ListStyled>
}
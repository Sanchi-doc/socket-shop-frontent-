import { useState } from "react"
import { useDispatch } from "react-redux"
import { toast } from "react-toastify"
import { login } from "../../redux/auth/authOperations"
import { TbEye, TbEyeClosed } from "react-icons/tb";
import * as SC from './login.styled'

export const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isShowPass, setShowPass] = useState(false)

    const handleShowPass = () => {
        setShowPass(!isShowPass)
    }

    const handleInputChange = (event) => {
        const { name, value } = event.target
        switch (name) {
            case 'email':
                setEmail(value)
                return
            case 'password':
                setPassword(value)
                return
            default: return
        }
    }

    const dispatch = useDispatch()
    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const result = await dispatch(login({ email, password })).unwrap()
            localStorage.setItem('token', result.token)
        } catch {
            toast.error('Wrong email or password')
        }
    }

    return <SC.formStyled onSubmit={handleSubmit}>
        <SC.TitleStyled>Welcome <em>back</em></SC.TitleStyled>
        <SC.SubtitleStyled>Sign in to your Socket Market account.</SC.SubtitleStyled>

        <SC.LabelStyled>
            Email
            <SC.inputStyled type='email' name='email' value={email} onChange={handleInputChange} placeholder="you@example.com" autoComplete="email" required />
        </SC.LabelStyled>

        <SC.LabelStyled>
            Password
            <SC.PassWrapStyled>
                <SC.inputStyled type={isShowPass ? 'text' : 'password'} name='password' value={password} onChange={handleInputChange} placeholder="Your password" autoComplete="current-password" required />
                <button type="button" onClick={handleShowPass} aria-label={isShowPass ? 'Hide password' : 'Show password'}>
                    {isShowPass ? <TbEye /> : <TbEyeClosed />}
                </button>
            </SC.PassWrapStyled>
        </SC.LabelStyled>

        <button type='submit'>Sign in</button>

        <SC.SwitchStyled>
            New to Socket Market? <SC.SwitchLinkStyled to="/register">Create account</SC.SwitchLinkStyled>
        </SC.SwitchStyled>
    </SC.formStyled>
}

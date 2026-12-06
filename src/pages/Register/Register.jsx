import { useState } from "react"
import { useDispatch } from "react-redux"
import { toast } from "react-toastify"
import { register } from "../../redux/auth/authOperations"
import { TitleStyled, SubtitleStyled, LabelStyled, SwitchStyled, SwitchLinkStyled } from '../Login/login.styled'
import * as SC from './register.styled'

export const Register = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const dispatch = useDispatch()
    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const result = await dispatch(register({ name, email, password })).unwrap()
            localStorage.setItem('token', result.token)
        } catch {
            toast.error('Could not create account. Maybe this email is already taken?')
        }
    }

    const handleInputChange = (event) => {
        const { name, value } = event.target
        switch (name) {
            case 'name':
                setName(value)
                return
            case 'email':
                setEmail(value)
                return
            case 'password':
                setPassword(value)
                return
            default: return
        }
    }

    return <SC.formStyled onSubmit={handleSubmit}>
        <TitleStyled>Create <em>account</em></TitleStyled>
        <SubtitleStyled>Join Socket Market and start shopping.</SubtitleStyled>

        <LabelStyled>
            Name
            <SC.inputStyled type='text' name='name' value={name} onChange={handleInputChange} placeholder="Your name" autoComplete="name" required />
        </LabelStyled>
        <LabelStyled>
            Email
            <SC.inputStyled type='email' name='email' value={email} onChange={handleInputChange} placeholder="you@example.com" autoComplete="email" required />
        </LabelStyled>
        <LabelStyled>
            Password
            <SC.inputStyled type='password' name='password' value={password} onChange={handleInputChange} placeholder="At least 6 characters" autoComplete="new-password" minLength={6} required />
        </LabelStyled>

        <button type='submit'>Create account</button>

        <SwitchStyled>
            Already have an account? <SwitchLinkStyled to="/login">Sign in</SwitchLinkStyled>
        </SwitchStyled>
    </SC.formStyled>
}

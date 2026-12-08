import { useEffect, useState } from 'react'
import { TbEye } from "react-icons/tb";
import { TbEyeClosed } from "react-icons/tb";
import { FaFileImage } from "react-icons/fa";
import { useGetUserQuery } from '../../redux/user/userOperation';
import { useUpdateUserMutation } from '../../redux/user/userOperation';
import {toast} from 'react-toastify'
import * as SC from './Cabinel.styled'
export const Cabinet = () => {
    const {data} = useGetUserQuery()
    const [updateUser] = useUpdateUserMutation()
    const [name, setName] = useState(data?.data.name)
    const [email, setEmail] = useState(data?.data.email)
    const [password, setPassword] = useState('')
    const [isShowPass, setShowPass] = useState(false)
    const [avatarUrl, setAvatarUrl] = useState(null)
    const [avatar, setAvatar] = useState(data?.data.avatarURL ?? 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Unknown_person.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original')
    
    useEffect(()=>{
        setName(data?.data.name)
        setEmail(data?.data.email)
        if (data?.data.avatarURL) setAvatar(data.data.avatarURL)
    },[data])
    
    const handleShowPass = () => {
        setShowPass(!isShowPass)
    }

    const handleInputChange = (event) => {
       const {name, value, files} = event.target
       switch(name){
        case 'name':
        setName(value)
        return
        case 'email':
        setEmail(value)
        return
        case 'password':
        setPassword(value)
        return
        case 'avatar':
        setAvatarUrl(files[0])
        return
        default: return    
       }
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        const formData = new FormData()
        formData.append('name', name)
        formData.append('email', email)
        formData.append("avatar", avatarUrl? avatarUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Unknown_person.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original")
        updateUser(formData)
        toast.success('Profile updated successfully!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    return <>
    <SC.h2Styled>Hello{name ? <>, <em>{name}</em></> : ''}</SC.h2Styled>
    <SC.SubtitleStyled>Manage your profile and account settings.</SC.SubtitleStyled>
    <SC.formStyled onSubmit={handleSubmit}>
    <SC.LabelImageWraper>
        <SC.spanStyled>Upload a photo</SC.spanStyled>
        <SC.divImageStyled>
            <FaFileImage/>
        </SC.divImageStyled>
        <SC.inputFileStyled type='file' accept='image/*, .png, .jpeg, .webp ' name='avatar' onChange={handleInputChange} />
    {!avatarUrl?<SC.imageStyle src={avatar} alt="cabinet"/>: <SC.imageStyle src={URL.createObjectURL(avatarUrl)} alt="cabinet"/>}
    </SC.LabelImageWraper>
    <SC.divStyled>
        <SC.paragrafStyled>Name</SC.paragrafStyled>
    <SC.inputStyled type="text" name="name" value={name} placeholder="change your name" onChange={handleInputChange} />
        <SC.paragrafStyled>Email</SC.paragrafStyled>
    <SC.inputStyled type="email" name='email' value={email} placeholder="change your email" onChange={handleInputChange} />
     <SC.passStyled>
        <SC.paragrafStyled>Password</SC.paragrafStyled>
      <SC.inputStyled type={isShowPass ? 'text' : 'password'} name="password"  value={password} placeholder="change your password" onChange={handleInputChange}/>
      <SC.hideButtonStyled type='button' onClick={handleShowPass} aria-label={isShowPass ? 'Hide password' : 'Show password'}>{isShowPass ? <TbEye/> : <TbEyeClosed/>}</SC.hideButtonStyled>
     </SC.passStyled>
     <SC.buttonStyled type='submit'>Save changes</SC.buttonStyled>
    </SC.divStyled>
    </SC.formStyled></>
}
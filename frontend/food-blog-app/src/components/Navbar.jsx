import React, { useEffect, useState } from 'react'
import Modal from './Modal'
import InputForm from './InputForm'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
   const [isOpen,setOpen]=useState(false)
   let token =localStorage.getItem("token")
   const [isLogin,setIsLogin]=useState(token ? false:true)
   let user=JSON.parse(localStorage.getItem("user"))

   useEffect(()=>{
    setIsLogin(token ? false :true)
   },[token])

   const checkLogin=()=>{
    if(token){
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setIsLogin(true)
    }else
    {
        setOpen(true)
    }
       
   }
  return (
    <>
      <header>
        <h2>Food Blog</h2>
        <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li onClick={()=>isLogin && setOpen(true)}><NavLink to={!isLogin ? "/myRecipe":"/"}>My Recipe</NavLink></li>
            <li onClick={()=>isLogin && setOpen(true)}><NavLink to={!isLogin ?"/favRecipe":"/"}>Favroites</NavLink></li>
            <li onClick={checkLogin}><p className='login'>{(isLogin)?"Login":"Logout"}{user?.email ? `(${user?.email})` :""}</p></li>
        </ul>
      </header>
      { (isOpen)&& <Modal onClose={()=>setOpen(false)}><InputForm setOpen={()=>setOpen(false)}/></Modal>}
    </>
  )
}

export default Navbar
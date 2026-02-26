import React, { useState } from 'react'
import axios from 'axios'
const InputForm = ({setOpen}) => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const[isSignUp,setSignUp]=useState(false)
    const [error,setError]=useState("")

    const handleOnSubmit=async(e)=>{
        e.preventDefault()
        let endpoint=(isSignUp)?"signUp":"login"
        await axios.post(`http://localhost:5000/${endpoint}`,{email,password})
        .then((res)=>{
            localStorage.setItem("token",res.data.token)
            localStorage.setItem("user",JSON.stringify(res.data.user))
            setOpen()
        })
        .catch(data=>setError(data.response?.data.error))
    }

//     const handleOnSubmit = async (e) => {
//     e.preventDefault()

//     // 🔑 MATCH BACKEND ENDPOINTS EXACTLY
//     const endpoint = isSignUp ? "signUp" : "login"

//     try {
//         const res = await axios.post(
//             `http://localhost:5000/${endpoint}`,
//             { email, password }
//         )

//         // ✅ SAFETY CHECK
//         if (!res.data.token) {
//             setError("Authentication failed: token not received")
//             return
//         }

//         localStorage.setItem("token", res.data.token)
//         localStorage.setItem("user", JSON.stringify(res.data.user))

//         setOpen()
//     } catch (err) {
//         setError(err.response?.data?.message || "Authentication failed")
//     }
// }

  return (
    <>
    <form className='form' onSubmit={handleOnSubmit}>
        <div className='form-control'>
             <label>Email</label>
             <input type='email' className='input' value={email} onChange={(e)=>setEmail(e.target.value)} autoComplete="off" required></input>
        </div>
        <div className='form-control'>
             <label>Password</label>
             <input type='password' className='input' onChange={(e)=>setPassword(e.target.value)} required></input>
        </div>
        <button className='button'type='submit' >{(isSignUp)?"SignUp":"Login"}</button><br></br>
          {(error!="")&&<h6  className='error'>{error}</h6>}
        <p onClick={()=>setSignUp(pre=>!pre)}>{(isSignUp) ? "Already Have Account": "Create New Account"}</p>
    </form>
    </>
  )
}
export default InputForm
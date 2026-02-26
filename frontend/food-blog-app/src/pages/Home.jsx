import React, { useState } from 'react'
import foodRecipe from '../assets/foodRecipe.png'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Recipeitem from '../components/Recipeitem'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import InputForm from '../components/InputForm'
export default function Home () {
    const [isOpen,setIsOpen]=useState(false)
         
     const navigate=useNavigate()
     const addRecipe=()=>{
      let token=localStorage.getItem("token")
      if(token)
      {
            navigate("/addRecipe")
      }
      else
      {
         setIsOpen(true)
      }
     }
     
  return (
    <>
    <section className='home'>
        <div className='left'>
           <h1> Food Recipe</h1>
           <h5>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.</h5>
           <button onClick={addRecipe}> Share Your Recipe</button>
        </div>
        <div className='right'>
            <img src={foodRecipe }width="320px" height="300px"></img>
        </div>
    </section>
    <div className='bg'>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#d4f6e8" fillopacity="1" d="M0,128L12.6,128C25.3,128,51,128,76,138.7C101.1,149,126,171,152,149.3C176.8,128,202,64,227,48C252.6,32,278,64,303,112C328.4,160,354,224,379,218.7C404.2,213,429,139,455,101.3C480,64,505,64,531,64C555.8,64,581,64,606,80C631.6,96,657,128,682,128C707.4,128,733,96,758,117.3C783.2,139,808,213,834,229.3C858.9,245,884,203,909,176C934.7,149,960,139,985,128C1010.5,117,1036,107,1061,117.3C1086.3,128,1112,160,1137,197.3C1162.1,235,1187,277,1213,272C1237.9,267,1263,213,1288,197.3C1313.7,181,1339,203,1364,208C1389.5,213,1415,203,1427,197.3L1440,192L1440,320L1427.4,320C1414.7,320,1389,320,1364,320C1338.9,320,1314,320,1288,320C1263.2,320,1238,320,1213,320C1187.4,320,1162,320,1137,320C1111.6,320,1086,320,1061,320C1035.8,320,1011,320,985,320C960,320,935,320,909,320C884.2,320,859,320,834,320C808.4,320,783,320,758,320C732.6,320,707,320,682,320C656.8,320,632,320,606,320C581.1,320,556,320,531,320C505.3,320,480,320,455,320C429.5,320,404,320,379,320C353.7,320,328,320,303,320C277.9,320,253,320,227,320C202.1,320,177,320,152,320C126.3,320,101,320,76,320C50.5,320,25,320,13,320L0,320Z"></path></svg>
    </div>
    { (isOpen)&& <Modal onClose={()=>setOpen(false)}><InputForm setOpen={()=>setOpen(false)}/></Modal>}
       <div className='recipe'>
          <Recipeitem/>
       </div>
    </>
  )
}

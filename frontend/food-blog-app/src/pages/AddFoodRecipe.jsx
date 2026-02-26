import React, { useState } from 'react'
import axios from "axios"

import { useNavigate } from 'react-router-dom'

const AddFoodRecipe = (e) => {
    const [recipeData,setRecipeData]=useState({})
    const navigate=useNavigate()
    const onHandleChange=(e)=>{
              let val = (e.target.name === "ingredients") ? e.target.value.split(",") : (e.target.name === "file") ? e.target.files[0] : e.target.value
             setRecipeData(pre=>({...pre,[e.target.name]:val}))

    }
    const onHandleSubmit=async(e)=>{
        e.preventDefault()
        console.log(recipeData)
        await axios.post("http://localhost:5000/recipe",recipeData,{
            headers:{
                'Content-Type':'multipart/form-data',
                'authorization':'bearer '+localStorage.getItem("token")
            }
        })
        .then(()=>navigate("/"))

    }
  return (
    <>
    <div className='container'>
        <form className='form' onSubmit={onHandleSubmit}>
            <div className='form-control'> 
                 <label>Title</label>
                 <input type='text' className='input' name="title" onChange={onHandleChange}></input>
            </div>
            <div className='form-control'> 
                 <label>Time</label>
                 <input type='text' className='input' name="time" onChange={onHandleChange}></input>
            </div>
            <div className='form-control'> 
                 <label>Ingredients</label>
                 <textarea type='text' className='input-textarea' name="ingredients" rows="5" onChange={onHandleChange}></textarea>
            </div>
            <div className='form-control'> 
                 <label>Instructions</label>
                 <textarea type='text' className='input-textarea' name="instructions" rows="5"onChange={onHandleChange}></textarea>
            </div>
            <div className='form-control'> 
                 <label>Recipe Image</label>
                 <input type='file' className='input' name="file" onChange={onHandleChange}></input>
            </div>
            <button type="submit">Add Recipe</button>
        </form>

    </div>
    </>
  )
}

export default AddFoodRecipe


// import React, { useState } from 'react'
// import axios from "axios"
// import { useNavigate } from 'react-router-dom'

// const AddFoodRecipe = () => {
//     const [recipeData, setRecipeData] = useState({
//         title: "",
//         time: "",
//         ingredients: [],
//         instructions: "",
//         file: null
//     })

//     const navigate = useNavigate()

//     const onHandleChange = (e) => {
//         const { name, value, files } = e.target

//         let val
//         if (name === "ingredients") {
//             val = value.split(",")
//         } else if (name === "file") {
//             val = files[0]
//         } else {
//             val = value
//         }

//         setRecipeData(prev => ({ ...prev, [name]: val }))
//     }

//     const onHandleSubmit = async (e) => {
//         e.preventDefault()

//         const token = localStorage.getItem("token")
//         if (!token) {
//             alert("Please login again")
//             return
//         }

        
//         const formData = new FormData()
//         formData.append("title", recipeData.title)
//         formData.append("time", recipeData.time)
//         formData.append("instructions", recipeData.instructions)
//         formData.append("ingredients", recipeData.ingredients.join(","))
//         formData.append("file", recipeData.file)

//         try {
//             await axios.post(
//                 "http://localhost:5000/recipe",
//                 formData,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                         // ❌ DO NOT set Content-Type manually
//                     }
//                 }
//             )

//             navigate("/")
//         } catch (err) {
//             console.error(err.response?.data || err.message)
//             alert("Failed to add recipe")
//         }
//     }

//     return (
//         <div className='container'>
//             <form className='form' onSubmit={onHandleSubmit} encType="multipart/form-data">

//                 <div className='form-control'>
//                     <label>Title</label>
//                     <input
//                         type='text'
//                         className='input'
//                         name="title"
//                         onChange={onHandleChange}
//                         required
//                     />
//                 </div>

//                 <div className='form-control'>
//                     <label>Time</label>
//                     <input
//                         type='text'
//                         className='input'
//                         name="time"
//                         onChange={onHandleChange}
//                         required
//                     />
//                 </div>

//                 <div className='form-control'>
//                     <label>Ingredients (comma separated)</label>
//                     <textarea
//                         className='input-textarea'
//                         name="ingredients"
//                         rows="5"
//                         onChange={onHandleChange}
//                         required
//                     />
//                 </div>

//                 <div className='form-control'>
//                     <label>Instructions</label>
//                     <textarea
//                         className='input-textarea'
//                         name="instructions"
//                         rows="5"
//                         onChange={onHandleChange}
//                         required
//                     />
//                 </div>

//                 <div className='form-control'>
//                     <label>Recipe Image</label>
//                     <input
//                         type='file'
//                         className='input'
//                         name="file"
//                         onChange={onHandleChange}
//                         accept="image/*"
//                         required
//                     />
//                 </div>

//                 <button type="submit">Add Recipe</button>
//             </form>
//         </div>
//     )
// }

// export default AddFoodRecipe

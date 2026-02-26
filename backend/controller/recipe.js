const Recipes = require("../models/recipe")
const multer  = require('multer')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname
    cb(null, filename)
  }
})

const upload = multer({ storage: storage })

const getRecipes = async(req, res) => {
  const recipes=await Recipes.find()
  return res.json(recipes)
}

const getRecipe = async(req, res) => {
  const recipe=await Recipes.findById(req.params.id)
  res.json(recipe)
}

const addRecipe = async (req, res) => {
    console.log(req.user)
    
  try {
    
    const { title, ingredients, instructions, time } = req.body

    if (!title || !ingredients || !instructions || !time) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const newRecipe = await Recipes.create({
      title,
      ingredients,
      instructions,
      time,
      coverImage:req.file.filename,
      createdBy:req.user.id
    })

    res.json(newRecipe)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const editRecipe = async(req, res) => {
  const { title, ingredients, instructions, time } = req.body
  let recipe=await Recipes.findById(req.params.id)
  try{
  if(recipe){
    await Recipes.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json({title, ingredients, instructions, time})
  }
  }catch (err) {
    res.status(500).json({ message: err.message })
  }   
}
const deleteRecipe = (req, res) => {
  res.json({ message: "delete recipe" })
}

module.exports = {
  getRecipes,
  getRecipe,
  addRecipe,
  editRecipe,
  deleteRecipe,
  upload
}


const express=require('express')
const recipeController=require('../Controller/recipeController')
const testimonyController=require('../Controller/testiMonyController')
const userController=require('../Controller/userController')
const jwtMiddileware=require('../Middleware/jwtMiddileware')
const downloadController=require('../Controller/downloadController')
const savedRecipeController=require('../Controller/savedRecipeController')
const upload = require('../Middleware/multer')
const router=new express.Router()

// getAll-Recipe
router.get('/all-recipes',recipeController.getAllRecipes)

// add-testimony
router.post('/add-testimony',testimonyController.addTestimonyController)

// register
router.post('/register',userController.register)

// login
router.post('/login',userController.login)

// getARecipe
router.get('/recipe/:id/view',jwtMiddileware,recipeController.getARecipe)

// getAllRelatedRecipe
router.get('/related-recipe',jwtMiddileware,recipeController.getAllRelatedRecipe)

// downloadRecipe
router.post('/recipe/:recipeId/downloads',jwtMiddileware,downloadController.addDownloadController)

// savedRecipe
router.post('/recipe/save',jwtMiddileware,savedRecipeController.saveRecipeController)

// getSavedRecipe
router.get('/saved-recipes',jwtMiddileware,savedRecipeController.getSavedRecipeController)

// removeSavedRecipe
router.delete('/saved-recipes/:id/remove',jwtMiddileware,savedRecipeController.removeRecipeController)

// getAllUsers
router.get('/all-users',jwtMiddileware,userController.getAllUsers)

//getAllDownloads
router.get('/all-downloads',jwtMiddileware,downloadController.getAllDownloadController)

//getAllTestimonys
router.get('/all-testimonys',jwtMiddileware,testimonyController.getAllTestimonyController)

//getAllTestimonys
router.get('/testimonys/:id',jwtMiddileware,testimonyController.updateTestimonials)

// deleteTestimony
router.delete('/all-testimonys/:id/delete',jwtMiddileware,testimonyController.deleteTestimony)

//addMoreRecipe
router.post('/add-recipe',jwtMiddileware,recipeController.addRecipeController)

// deleteRecipe
router.delete('/all-recipes/:id/delete',jwtMiddileware,recipeController.deleteRecipe)

// getProfile
router.get('/my-profile',jwtMiddileware,userController.getProfile)

// addProfilePic
// updateProfile
router.put("/my-profile/update-profile", jwtMiddileware,upload.single('profilePic'),userController.updateProfile)


module.exports=router
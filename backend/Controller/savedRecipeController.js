const savedRecipes=require('../Model/savedRecipeSchema')

exports.saveRecipeController = async (req, res) => {
    console.log("Inside saved recipe function");

    const { id, name, cuisine, image } = req.body;
    const userId = req.payload

    try {
        const existingRecipe = await savedRecipes.findOne({ recipeId: id, userId: userId });
        
        if (existingRecipe) {
            res.status(406).json("Recipe already exists in the Saved Collection for this user");
        } else {
            const newRecipe = new savedRecipes({
                recipeId: id,
                name,
                cuisine,
                image,
                userId
            });

            await newRecipe.save();
            res.status(200).json(newRecipe);
        }
    } catch (err) {
        res.status(401).json(err)
}
};


// getSavedRecipe
exports.getSavedRecipeController=async(req,res)=>{
    console.log("inside get saved recipe function");

    const userId=req.payload
    
    try{
        const allSavedRecipes=await savedRecipes.find({userId})
        res.status(200).json(allSavedRecipes)
    }catch(err){
        res.status(401).json(err)
    }
}

// removeRecipe
exports.removeRecipeController=async(req,res)=>{
    console.log("inside removeRecipeController");

    const {id}=req.params

    try{
        const removeRecipe=await savedRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)
    }catch(err){
        res.status(401).json(err)
    }

}
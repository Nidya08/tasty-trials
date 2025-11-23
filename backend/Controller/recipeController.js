const recipes=require('../Model/recipeSchema')

// getAll-Recipes

exports.getAllRecipes=async(req,res)=>{
    console.log("Inside get recipe function");
    try{
        const allRecipes=await recipes.find()
        res.status(200).json(allRecipes)
    }catch(err){
        res.status(401).json(err)
    }
}


// getA-Recipe

exports.getARecipe=async(req,res)=>{
    console.log("inside get a recipe function");
    const {id}=req.params
    try{
        const viewRecipe=await recipes.findOne({_id:id})
        res.status(200).json(viewRecipe)
    }catch(err){
        res.status(401).json(err)
    }
}

// getAllRelatedRecipe

exports.getAllRelatedRecipe=async(req,res)=>{
    console.log("Inside getallRelatedRecipes function");

    const searchCuisines=req.query.cuisine
    const query={
        cuisine:{
            $regex:searchCuisines,$options:"i"
        }
    }

    try{
        const allRelatedRecipes=await recipes.find(query)
        res.status(200).json(allRelatedRecipes)
    }catch(err){
        res.status(401).json(err)
    }
}

// addMoreRecipe
exports.addRecipeController=async(req,res)=>{
    console.log("Inside add recipe function");
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    try{
        const existingRecipe=await recipes.findOne({name})
        if(existingRecipe){
            res.status(406).json("recipe already exist...add another one")
        }else{
            const newRecipe=new recipes({
                name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(401).json(err)
    }
}

// deleteRecipe
exports.deleteRecipe = async(req,res)=>{
    console.log("Inside delete recipe function");
    const { id } = req.params;

    try{
        const deletedRecipe = await recipes.findByIdAndDelete(id);

        if(deletedRecipe) {
            res.status(200).json("Recipe deleted successfully!");
        }else{
            res.status(404).json("Recipe not found!");
        }
    }catch(err) {
        console.error(err);
        res.status(500).json("An error occurred while deleting the recipe");
    }
};

// updateRecipe
    exports.updateRecipe = async (req, res) => {
    console.log("Inside update recipe function");
    const { id } = req.params;
    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body;

    try {
        const updatedRecipe = await recipes.findByIdAndUpdate(
            id,
            { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType },
            { new: true, runValidators: true }
        );

        if (!updatedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json(updatedRecipe);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


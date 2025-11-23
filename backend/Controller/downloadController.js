const downloads = require('../Model/downloadSchema')

exports.addDownloadController=async(req,res)=>{
    console.log("Inside download controller function");

    const {recipeId}=req.params
    const {name,cuisine}=req.body
    const existingRecipe = await downloads.findOne({recipeId})

    try{
        if(existingRecipe){
            existingRecipe.count+=1
            await existingRecipe.save()
            res.status(200).json(existingRecipe)
        }else{
            const newDownloadRecipe = new downloads({
                recipeId,recipeName:name,recipeCuisine:cuisine,count:1
            })
            await newDownloadRecipe.save()
            res.status(200).json(newDownloadRecipe)
        }
    }catch(err){
        res.status(401).json(err)
    }
    
}

exports.getAllDownloadController=async(req,res)=>{
    console.log("inside get all download function");

    try{
        const allDownloads = await downloads.find()
        res.status(200).json(allDownloads)

    }catch(err){
        res.status(401).json(err)
    }
    
}
const testimonys = require('../Model/testiMonySchema')

// add Testimonys
exports.addTestimonyController = async (req, res) => {
    console.log("Inside testimony function");
    const { name, email, message } = req.body
    try {
        const newMessage = new testimonys({
            name, email, message
        })
        await newMessage.save()
        res.status(200).json(newMessage)
    } catch (err) {
        res.status(401).json(err)
    }
}

// get Testimony
exports.getAllTestimonyController = async (req, res) => {
    console.log("Inside all users function");
    try {
        const allTestimonys = await testimonys.find()
        res.status(200).json(allTestimonys)
    } catch (err) {
        res.status(401).json(err)
    }
}


exports.updateTestimonials = async (req, res) => {
    console.log("Inside update testimony");
    const { id } = req.params
    const status = req.query.status
    try {
        const existingTestimony = await testimonys.findById({ _id: id })
        existingTestimony.status = status
        await existingTestimony.save()
        res.status(200).json(existingTestimony)
    } catch (err) {
        res.status(401).json(err)
    }
}

// deleteTestimony
exports.deleteTestimony = async (req, res) => {
    console.log("Inside update testimony");
    const { id } = req.params;
    try {
        const deletedTestimony = await testimonys.findByIdAndDelete(id);
        if (deletedTestimony) {
            res.status(200).json("Testimony deleted successfully!");
        } else {
            res.status(404).json("Testimony not found!");
        }
    } catch (err) {
        console.error(err);
        res.status(500).json("An error occurred while deleting the recipe");
    }
};
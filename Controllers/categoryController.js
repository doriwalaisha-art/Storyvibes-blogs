const category = require('../models/Category');
const Blog = require('../models/Blog');

const category_page = async (req , res) => {
    console.log("category page");
    try {
        const categories = await category.find();
        res.render('category', {categories});
    }  catch (error) {
        res.status(500).send("Error fetching categories");
    }
}

const add_category = async (req,res) => {
    console.log("add category");
    try{
        const newCategory = new category({
            name : req.body.name
        });

        await newCategory.save();
        res.redirect('/category');
    }catch(error){
        res.status(500).send("Error adding category");
    }
}

const delete_category = async (req,res) => {

    try {

        const categoryId = req.params.id;

        const deletedCategory = await category.findByIdAndDelete(categoryId);

        await Blog.deleteMany({
            category: deletedCategory.name
        });

        res.redirect('/category');

    } catch (error) {

        res.status(500).send("Error deleting category");

    }

}

module.exports = {
    category_page,
    add_category,
    delete_category
}

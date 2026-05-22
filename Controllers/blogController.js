const Blog = require('../models/Blog');
const category = require ('../models/Category')

const blog_index = async (req, res) => {
    try{
        const categories = await category.find();
        res.render('index', {categories});
    }
    catch(err){
        res.status(500).send("error")
    }
};

const blog_all = async (req , res ) => {
    try{
        const blogs = await Blog.find().sort({createdAt : -1});
        res.json(blogs);
    }  
    catch(err){
        res.status(500).send("error")
    }
};

const create_blog = async (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ error: "Title is required" }); 
    }
    const newBlog = new Blog(req.body);
    await newBlog.save();
    return res.status(201).json({ message: "Success" });
};

const getEditPage = async (req , res ) => {
    try{
        const blog = await Blog.findById(req.params.id);
        const categories = await category.find();

        if(!blog) {
            return res.status(404).send("Blog not found")
        }
        res.render('edit',{blog,categories});
    }
    catch(error){
        res.status(500).send("error loading edit page")
    }
};

const updateBlog = async (req, res) => {
    try{
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true}
        );

        
        if(!updatedBlog) {
            return res.status(404).json({error:"blog not found"});
        }
        res.json({ message: "Blog updated successfully!", blog : updatedBlog });
    }catch(error){
        res.status(500).json({error:"error updateing blog"});
    }
};

const delete_blog = async (req, res) => {
    try{
        const id = req.params.id;
        await Blog.findByIdAndDelete(id);
        res.status(200).json({message : "Blog Deleted"});
    }
    catch(error){
        res.status(500).json({message : "error"});
    }
}

module.exports= {
    blog_index,
    blog_all,
    create_blog,
    getEditPage,
    updateBlog,
    delete_blog

}
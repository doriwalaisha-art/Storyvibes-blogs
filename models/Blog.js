const mongoose = require('mongoose');
const blogSchema = new mongoose.Schema({
    author : String,
    title : String,
    description : String,
    category : String,
    createdAt : { type : Date , default : Date.now }
});

module.exports = mongoose.model('Blog',blogSchema);
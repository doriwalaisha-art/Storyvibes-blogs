const express = require('express');
const router = express.Router();
const blogController = require('../Controllers/blogController');

router.get('/',blogController.blog_index);

router.get('/api/blogs',blogController.blog_all)
router.post('/api/blogs',blogController.create_blog);

router.get('/edit/:id',blogController.getEditPage);
router.put('/api/blogs/:id',blogController.updateBlog);

router.delete('/api/blogs/:id',blogController.delete_blog);


module.exports = router
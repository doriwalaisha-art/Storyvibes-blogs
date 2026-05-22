const express = require('express');
const router = express.Router();
const categoryController = require('../Controllers/categoryController');

router.get('/category',categoryController.category_page);
router.post('/category/add',categoryController.add_category);
router.get('/category/delete/:id',categoryController.delete_category);

module.exports = router;
const express = require('express');
const mongoose = require('mongoose');
const Blog = require('./models/Blog');
const category = require('./models/Category');
const blogRoutes = require('./routes/blogRoutes')
const categoryRoutes = require('./routes/categoryRoutes');
const path = require('path');

const app = express();

//middlewear
app.set('view engine','ejs');
app.use(express.static('public'));
app.use(express.urlencoded({extended : true}));
app.use(express.json());

//connected to mongodb
const dbURI ='mongodb+srv://net-ninja:test1234@clustertut.de7r3xx.mongodb.net/storyvibes?retryWrites=true&w=majority';
mongoose.connect(dbURI)
.then((reult) => {
    console.log("MongoDB Connected");
    app.listen(3000, () => {
        console.log(" Server running on port 3000");
    });
})
.catch((err) => {
    console.log(" DB Error:", err);
});

app.use('/',blogRoutes);
app.use(categoryRoutes);

async function seed() {
    if (await category.countDocuments() === 0) {
        await category.insertMany([{ name: 'lifestyle' }, { name: 'Food' }, { name: 'Health' }]);
    }
}
seed();


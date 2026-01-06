const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://patelnency2935_db_user:1234@cluster0.uxzywt6.mongodb.net/test');
app.get('/get', (req, res) => {
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err)) 

})
    const task = req.body.task;
app.post('/add', (req, res) => {
const task = req.body.task;   
TodoModel.create({
    task: task
})

}) 

app.listen(3001, () => {
    console.log("Server is Running");
})

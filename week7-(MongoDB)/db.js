const mongoose = require("mongoose")

const Schema = mongoose.Schema
const ObjectId = Schema.ObjectId;


const Users = new Schema({
    email: String,
    password: String,
    name: String,
})

const Todos = new Schema({
    todoTxt: String,
    isDone: Boolean,
    userID: ObjectId
})


const UserModel = mongoose.model("users", Users)
const TodoModel = mongoose.model("todos", Todos)


module.exports = {
    UserModel,
    TodoModel
}

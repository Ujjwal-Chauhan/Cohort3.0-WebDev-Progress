const fs = require("fs")

const { Command } = require('commander'); 
const program = new Command()

program
    .name("todoCommands")
    .description("Adds or Delete a todo")
    .version("0.8.0")

program.command("addTodo")
    .description("adds the todo")
    .argument("<todoTxt>", "todo to be added")
    .action((todoTxt) => {
        // JSON.parse: converts a "JSON string" - ({title: todoTxt, isclicked: "False"}) into a JavaScript "object/array"... ( since, We can’t work with "JSON strings", so we have to parse them)
        let todos = JSON.parse(fs.readFileSync("todos.json", "utf-8"))
        todos.push({
            title: todoTxt,
            isClicked: "False"
        })
        // JSON.stringify: converts javaScript object/array into a JSON-formatted string.
        fs.writeFileSync('todos.json', JSON.stringify(todos, null, 2))      
    })

program.parse() 
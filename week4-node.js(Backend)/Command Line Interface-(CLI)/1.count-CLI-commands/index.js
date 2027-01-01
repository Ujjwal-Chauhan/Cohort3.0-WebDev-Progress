const fs = require('fs');
const { Command } = require('commander');

const program = new Command()

program
    .name("count")
    .description("Command Line Interface-(CLI) to do file based tasks")
    .version("0.8.0")

program.command("count")
    .description("counts the number of words in a file!")
    .argument("<file>" , "file to read the data")
    .action((file) => {
        fs.readFile(file, "utf-8", (err, data) => {
            if(err) {
                console.log(err)
            } else {
                const words = data.split(" ").length + 1
                console.log(`There are ${words} words`)
            }
        })
    })

program.parse()


// CLI - node index.js count <filePath> 
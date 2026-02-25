import readline from "readline";

const rl = readline.createInterface({
    input:process.stdin,
    output: process.stdout
})


const todos=[];

const showMenu = () => {

     console.log("\n 1:Add a Task");
     console.log("2:  View tasks");
     console.log("3:Exit")
     r1.question("Choose  an  option: ",  handleInput )

     const handleInput = (Option) => {
        if(Option === 1){
            r1.question("Enter the Task: ", (task) => {
                todos.push(task);
                console.log("Task added: ",task);
                showMenu()
            })
            showMenu();
        }
     }
     )


}

showMenu();
 
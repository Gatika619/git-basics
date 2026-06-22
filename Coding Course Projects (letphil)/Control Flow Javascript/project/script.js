const tasks = [];

while (true) {
    // asking for user input
    let task = prompt("Enter a task (or type 'done' to finish)");
// check if user iput is done or Done or DONE
    if (task.toLowerCase()=== 'done') {
        break //* if done breaking out of while loop
    }
    tasks.push(task); // adding user input to tasks
    }

    // To display task
    console.log("Your Todo list:")
    for (let i = 0; i < tasks.length; i++)
        console.log(`${i+1}. ${tasks[i]}`)
    // tasks.forEach((task, index)=> {
    //     console.log(`${index +1}. ${task}`)
    // })

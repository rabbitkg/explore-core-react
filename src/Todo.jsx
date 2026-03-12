// export default function ToDo({task, isDone}){

//     return (
//         <li>Task: {task}</li>
//     )
// }


// export default function ToDo({task, isDone, time = 0}){
//     if(isDone === true){
//         return <li>Done: {task} Duration: {time}</li>
//     }
//     return <li>To do done {task}</li>
//     // else{
//     //     return <li>Pending: {task}</li>
//     // }
// }

// conditional rendering: 3 ternary
// condition ? true : false

// export default function ToDo({task, isDone, time = 0}){
//     return isDone ?
//         <li>Done: {task} time
//             : {time}</li> : <li>Not Done: {task}</li>
// }

// conditional rendering : 4 &&

export default function ToDo({task, isDone, time = 0}){
    return isDone && <li>Done Tasks: {task} time: {time}</li>
}
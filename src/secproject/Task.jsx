import React from 'react'
import Navbar from '../components/Navbar'
const Task = () => {
    let taskArr=[
        {id:1, taskName:'html study',status:'incomplete'},
        {id:2, taskName:'css study',status:'incomplete'},
        {id:3, taskName:'js study',status:'complete'},
    ]
  return (
    <div>
        <Navbar/>
      <h1>This is task app:</h1>

      <table border={1} cellPadding={10}>
        <thead>
            <tr>
                <th>Name</th>
                <th>Get OUt</th>
                <th>Nope</th>
            </tr>
        </thead>
        <tbody>
          {taskArr.map((val,i) => (
             <tr>
              <td>{val.Name}</td>
              <td>{val.taskName}</td>
              <td>{val.Nope}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

  )
}

export default Task

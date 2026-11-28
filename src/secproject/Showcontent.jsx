import React from 'react'
const Showcontent = () => {
    const students = [
    {
      id: 1,
      name: "Rajeev",
      age: 21,
      course: "CSE"
    },
    {
      id: 2,
      name: "Rahul",
      age: 20,
      course: "IT"
    },
    {
      id: 3,
      name: "Aman",
      age: 21,
      course: "CSE"
    }
    ];
    return (
    <div>
      {students.map((student) => (
        <div key={student.id}>
          <h2>{student.name}</h2>
          <p>Age: {student.age}</p>
          <p>Course: {student.course}</p>
        </div>
      ))}
    </div>
  )
}

export default Showcontent


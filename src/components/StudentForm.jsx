import { useState } from 'react'

function StudentForm({ addStudent }) {
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('')
  const [course, setCourse] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (
      name.trim() === '' ||
      roll.trim() === '' ||
      course.trim() === ''
    ) {
      alert('Please fill all fields')
      return
    }

    const student = {
      id: Date.now(),
      name: name.trim(),
      roll: roll.trim(),
      course: course.trim(),
      status: 'Active'
    }

    addStudent(student)

    setName('')
    setRoll('')
    setCourse('')
  }

  return (
    <div className="student-form">
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>
    </div>
  )
}

export default StudentForm

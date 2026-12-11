import { useState } from 'react'
import Dashboard from './components/Dashboard'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import './App.css'

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Arun Kumar',
      roll: '101',
      course: 'BCA',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya',
      roll: '102',
      course: 'BSc',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Rahul',
      roll: '103',
      course: 'BCom',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Divya',
      roll: '104',
      course: 'BBA',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Sai',
      roll: '105',
      course: 'MCA',
      status: 'Active'
    }
  ])

  function addStudent(student) {
    const exists = students.some(
      item => item.roll === student.roll
    )

    if (exists) {
      alert('Roll Number already exists')
      return
    }

    setStudents([...students, student])
  }

  function deleteStudent(id) {
    setStudents(
      students.filter(student => student.id !== id)
    )
  }

  return (
    <div className="app">
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <main className="content">

          <section id="dashboard">
            <Dashboard students={students} />
          </section>

          <section id="add-student">
            <StudentForm addStudent={addStudent} />
          </section>

          <section id="students">
            <StudentList
              students={students}
              deleteStudent={deleteStudent}
            />
          </section>

        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App

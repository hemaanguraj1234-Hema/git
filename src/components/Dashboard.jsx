
function Dashboard({ students }) {
  const departments = new Set(
    students.map(student => student.course)
  ).size

  const activeStudents = students.filter(
    student => student.status === 'Active'
  ).length

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <div className="cards">
        <div className="card">
          <h3>Total Students</h3>
          <h1>{students.length}</h1>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h1>{departments}</h1>
        </div>

        <div className="card">
          <h3>Active Students</h3>
          <h1>{activeStudents}</h1>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

import React, { useReducer } from 'react';

// Initial state
const initialState = {
  students: [
    { id: 1, name: 'Alice', status: 'Absent' },
    { id: 2, name: 'Bob', status: 'Absent' },
    { id: 3, name: 'Charlie', status: 'Absent' },
    { id: 4, name: 'Diana', status: 'Absent' },
    { id: 5, name: 'Eve', status: 'Absent' },
  ],
};

// Reducer function
function attendanceReducer(state, action) {
  switch (action.type) {
    case 'MARK_PRESENT':
      return {
        ...state,
        students: state.students.map(student =>
          student.id === action.payload ? { ...student, status: 'Present' } : student
        ),
      };
    case 'MARK_ABSENT':
      return {
        ...state,
        students: state.students.map(student =>
          student.id === action.payload ? { ...student, status: 'Absent' } : student
        ),
      };
    case 'RESET':
      return {
        ...state,
        students: state.students.map(student => ({ ...student, status: 'Absent' })),
      };
    default:
      return state;
  }
}

const Attendance = () => {
  const [state, dispatch] = useReducer(attendanceReducer, initialState);

  return (
    <div>
      <h2>Classroom Attendance</h2>
      <div>
        {state.students.map(student => (
          <div key={student.id} style={{ marginBottom: '10px' }}>
            <span>{student.name}: {student.status}</span>
            <button onClick={() => dispatch({ type: 'MARK_PRESENT', payload: student.id })}>
              Present
            </button>
            <button onClick={() => dispatch({ type: 'MARK_ABSENT', payload: student.id })}>
              Absent
            </button>
          </div>
        ))}
      </div>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset All</button>
      <h3>Attendance Table</h3>
      <table border="1" style={{ marginTop: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {state.students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
import './App.css'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import EmployeeComponent from './components/EmployeeComponent'  // Importing EmployeeComponent
import { BrowserRouter, Routes, Route } from 'react-router-dom'  

function App2() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* {localhost:8080/} */}
          <Route path='/' element={<ListEmployeeComponent />} />
          {/* {localhost:8080/employees} */}
          <Route path='/employees' element={<ListEmployeeComponent />} />
          {/* {localhost:8080/add-employee} */}
          <Route path='/add-employee' element={<EmployeeComponent />} />
           {/* {localhost:8080/edit-employee/1} */}
           <Route path='/edit-employee/:id' element={<EmployeeComponent />} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App2

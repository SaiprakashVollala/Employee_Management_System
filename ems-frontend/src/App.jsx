
import './App.css'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import HelloWorld from './HelloWorld'
import {BrowserRouter,Routes,Route} from 'react-router-dom'  
import Greeting from './Greeting.jsx'
import { firstComponent as FC,secondComponent as SC } from './MyExports/firstComponent.jsx'
import MC from './MyExports/firstComponent.jsx'
// import { Coloring } from './coloring/Coloring.jsx'
import StateAndSetState from './coloring/StateAndSetState.jsx'
// import MyComponent1 from './MyExports/firstComponent.jsx'
function App() {
  // const student = {
  //   rn:'1',
  //   id:'789'
  // }
  // const skills=["html","css","java"]
  return (
    <>
    <BrowserRouter>
    <HeaderComponent/>
      <Routes>
      <Route path ='/' element = {<ListEmployeeComponent/>}></Route>
      <Route path ='/employees' element = {<ListEmployeeComponent/>}></Route>
      <Route path ='/add-employees' element = {<EmployeeComponent/>}></Route>
      </Routes>
      <FooterComponent/>
     </BrowserRouter>
     {/* <HelloWorld name="krsna"/>
     <HelloWorld name="Rama"/> */}
     {/* <Greeting name="krsna"/> */}
     {/* <FC></FC> */}
     {/* <SC/> */}
     {/* <MyComponent/> */}
     {/* <MC/> */}
     {/* <MyComponent1/> */}
     {/* <Coloring 
        Fn="krsna"
        Ln="yadav"
        student={student}
        data={skills}
  />
  <StateAndSetState/> */}
    </>
  )
}

export default App

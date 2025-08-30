import { useState } from 'react'
import './App2.css'
// import addImg from './assets/icons/add.svg'

import logImg from './assets/icons/user-gear.svg'

// ********COMPONENTS IMPORTS**********
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Main from './components/Main'
import Profile from './components/Profile'

function App() {
  const [inputValue, setInputValue] = useState("")
  const [taskList, setTaskList] = useState([])
  return (
    <>
     <div className="container">
      <Header/>
      <Sidebar/>
      <Main inputValue={inputValue} setInputValue={setInputValue} taskList ={taskList} setTaskList={setTaskList}/>
      <Profile inputValue={inputValue} setInputValue={setInputValue} taskList ={taskList} setTaskList={setTaskList}/>
      {/* <div className="footer"></div> */}
     </div>
    </>
  )
}

export default App

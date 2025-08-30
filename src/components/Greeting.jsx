import heroImg2 from '../assets/images/h.png'
import clearImg from '../assets/icons/zap.svg'
import { useState } from 'react';


const Greeting = ({inputValue, taskList, setInputValue, setTaskList}) => {
    const addBtn = () =>{
        if (inputValue === null || inputValue.trim() === "")return;
        setTaskList([...taskList,inputValue])
        setInputValue("")
    }

    const clearBtn = () =>{
        setTaskList([])
    }

    const handleInput = (e) =>{
    setInputValue(e.target.value)
    console.log("hi")
}
    return ( 
         <div className="greeting">
            <div className="greet-img">
                <div className="g-img">
                    <img src={heroImg2} alt="" />
                </div>
            </div>
            <div className="greet-text">
                <h1>Hello Zuri</h1>
                <p className='glass'>What do you want to do today?</p>
                <div className="text-add">
                    <div className="input-box">
                        <input type="text" value={inputValue} onChange={handleInput} placeholder='Add Task'/>
                        <div className="add-btn plus" onClick={addBtn}>
                         <i class="fa-regular fa-plus"></i>
                    </div>
                    </div>
                   <div className="action-btns">
                     
                    <div className="add-btn clear" onClick={clearBtn}>
                        <img src={clearImg} alt="" />
                        <p>Clear</p>
                    </div>
                   </div>
                </div>
            </div>
        </div>
     );
}
 
export default Greeting;
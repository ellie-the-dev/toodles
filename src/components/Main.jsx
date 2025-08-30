
import Greeting from './Greeting'
const Main = ({inputValue, taskList, setInputValue, setTaskList}) => {
    const deleteTask = (id) =>{
        setTaskList(taskList.filter((_, index)=> id !== index ))
    }
    return ( 
        <div className="main">
            <Greeting inputValue={inputValue} setInputValue={setInputValue} taskList ={taskList} setTaskList={setTaskList}/>
            <div className="title">
                <h3>YOUR TASKS</h3>
                <div className="line"></div>
            </div>
            <div className="body">
                {
                    taskList.map((task, id)=>{
                        return(
                            <div className='card'>
                                <div className="card-header">
                                    <div className="left">
                                        <p>Task {id+1}</p>
                                    </div>
                                    <div className="right">
                                        <i class="fa-regular fa-edit"></i>
                                    </div>
                                </div>
                                <div className="card-body">
                                    {task}
                                </div>
                                <div className="card-footer">
                                    <div className="delete" onClick={()=>deleteTask(id)}>
                                        <i class="fa-regular fa-trash-can"></i>
                                        Delete
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
     );
}
 
export default Main;
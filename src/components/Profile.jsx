import heroImg from '../assets/images/hero (4).png'
import heroImg2 from '../assets/images/hero (3).png'

const Profile = ({inputValue, setInputValue, taskList, setTaskList}) => {
    return ( 
        <div className="profile">
            <div className="profile-pic">
                <div className="ppic">
                    <img src={heroImg} alt="" />
                </div>
            </div>
            <div className="profile-setts">
                <div className="blank"></div>
                <div className="title">
                    <h3>Zuri Manora</h3>
                    <p>You have <span className="active">{taskList.length} Tasks</span> left!</p>
                </div>
                <div className="pbtns">
                    <button id='add'>Add Task</button>
                    <button id='clear'>Clear all</button>
                </div>
            </div>
            <div className="more">
                <div className="more-img">
                    <div className="m-box">
                        <img src={heroImg2} alt="" />
                    </div>
                </div>
                <div className="more-text">
                    <h3>Loving it here?</h3>
                    <p>Try our <span className="active">free app</span> today!</p> 
                    <button>Get Now!</button>
                </div>

            </div>
      </div>
     );
}
 
export default Profile;
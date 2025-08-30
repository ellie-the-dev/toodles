import logImg from '../assets/icons/user-gear.svg'
import tasksImg from '../assets/icons/tasks.svg'
import homeImg from '../assets/icons/home.svg'
import timeImg from '../assets/icons/timeline.svg'

const Sidebar = () => {
    return ( 
        <div className="sidebar">
        <div className="top">
          <div className="logo">
            {/* <h4>T<i class="fa-regular fa-face-grin"></i><i class="fa-regular fa-face-grin-tongue-wink"></i>
DLES</h4> */}
            <h4>Toodles!</h4>
          </div>
          
        </div>
        <div className="mid">
            <div className="add">
              <div className="log-img">
                <img src={homeImg} alt="" />
            </div>
            </div>
            <br />
            <div className="add active">
              <div className="log-img">
                <img src={tasksImg} alt="" />
            </div>
            </div>
            <br />
            <div className="add">
              <div className="log-img">
                <img src={logImg} alt="" />
            </div>
            </div>
        </div>
        <div className="bottom">
          <div className="log-btn">
            <div className="log-img">
              <img src={timeImg} alt="" />
          </div>
          <p>Log Out</p>
          </div>

        </div>
      </div>
    );
}
 
export default Sidebar;
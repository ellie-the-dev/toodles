import smileImg from '../assets/icons/magnifying-glass.svg'
const Header = () => {
    return ( 
        <div className="header">
            <div className="input-box">
                <div className="input-img">
                <img src={smileImg} alt="" />
                </div>
                <input type="text" placeholder='Search anything'/>
            </div>
        </div>
     );
}
 
export default Header;
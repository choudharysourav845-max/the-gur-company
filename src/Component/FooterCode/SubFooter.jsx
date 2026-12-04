import { Link } from "react-router-dom";
import "./SubFooter.css";


function SubFooter(){
    return(
            <div className="sub-footer">
                <span>© 2024 <Link to="/">The Gur Company</Link>. All rights reserved.</span>
            </div>
    );
}
export default SubFooter;

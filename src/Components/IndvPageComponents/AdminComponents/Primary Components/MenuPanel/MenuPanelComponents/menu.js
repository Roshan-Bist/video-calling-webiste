import ReactToolTip from "react-tooltip";

import {useLocation} from "react-router-dom";
import {AiFillSetting,AiFillQuestionCircle,AiFillBell,AiTwotonePieChart,AiFillStar,AiOutlineBarChart,AiOutlineComment} from "react-icons/ai";
import {BsFillImageFill,BsFillHouseDoorFill,BsTable,BsFillCalendarEventFill,BsTagFill} from "react-icons/bs";
import {MdLocalDrink} from "react-icons/md";
import {FaUsers,FaCommentDollar} from "react-icons/fa";
import {BiNotepad} from "react-icons/bi";
import {CgOrganisation} from "react-icons/cg";

import {Link,Outlet} from "react-router-dom";

export const MenuLarge=()=>{
    const location=useLocation();
    
    return(
        <>
            <li className={(location.pathname==="/admin/dashboard")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/dashboard" className="nav-link"><AiTwotonePieChart/> <span> Dashboard </span> </Link>
            </li>
            <li className={(location.pathname==="/admin/role")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/role" className="nav-link"><BsFillHouseDoorFill/><span> Role </span></Link>
            </li>
            <li className={(location.pathname==="/admin/users")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/users" className="nav-link"><FaUsers/><span> Users </span></Link>
            </li>
            <li className={(location.pathname==="/admin/organizers")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/organizers" className="nav-link"><CgOrganisation/><span> Organizers </span></Link>
            </li>
            <li className={(location.pathname==="/admin/invoice")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/invoice" className="nav-link"><BsTable/><span> Invoice </span></Link>
            </li>
            <li className={(location.pathname==="/admin/category")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/category" className="nav-link"><MdLocalDrink/><span> Category </span></Link>
            </li>
            <li className={(location.pathname==="/admin/events" || location.pathname === "/admin/addEvent")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/events" className="nav-link"><BsFillCalendarEventFill/><span> Events </span></Link>
            </li>
            <li className={(location.pathname==="/admin/blogs")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/blogs" className="nav-link"><BiNotepad/><span> Blogs </span></Link>
            </li>
            <li className={(location.pathname==="/admin/coupon")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/coupon" className="nav-link"><BsTagFill/><span> Coupon </span></Link>
            </li>
            <li className={(location.pathname==="/admin/banner")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/banner" className="nav-link"><BsFillImageFill/><span> Banner </span></Link>
            </li>
            <li className={(location.pathname==="/admin/review")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/review" className="nav-link"><AiFillStar/><span> Review </span></Link>
            </li>
            <li className={(location.pathname==="/admin/reports")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/reports" className="nav-link"><AiOutlineBarChart/><span> Reports </span></Link>
            </li>
            <li className={(location.pathname==="/admin/notification")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/notification" className="nav-link"><AiFillBell/><span> Notification </span></Link>
            </li>
            <li className={(location.pathname==="/admin/tax")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/tax" className="nav-link"><FaCommentDollar/><span> Tax </span></Link>
            </li>
            <li className={(location.pathname==="/admin/faqs")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/faqs" className="nav-link"><AiFillQuestionCircle/><span> FAQs </span></Link>
            </li>
            <li className={(location.pathname==="/admin/settings")?"nav-item selectedLg":"nav-item"}>
                <Link to="/admin/settings" className="nav-link"><AiFillSetting/><span> Setttings </span></Link>
            </li>
            <Outlet/>
        </>
    )
}

export const MenuSmall=()=>{
    const location=useLocation();
    return(
        <>
            <li className={(location.pathname==="/admin/dashboard")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link data-tip="Dashboard" to="/admin/dashboard" className="nav-link"><AiTwotonePieChart/></Link>
            </li>
            <li className={(location.pathname==="/admin/role")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/role" data-tip="Role" className="nav-link"><BsFillHouseDoorFill/></Link>
            </li>
            <li className={(location.pathname==="/admin/users")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/users" data-tip="Users" className="nav-link"><FaUsers/></Link>
            </li>
            <li className={(location.pathname==="/admin/organizers")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/organizers" data-tip="Organizers" className="nav-link"><CgOrganisation/></Link>
            </li>
            <li className={(location.pathname==="/admin/invoice")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/invoice" data-tip="Orders" className="nav-link"><BsTable/></Link>
            </li>
            <li className={(location.pathname==="/admin/category")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/category" data-tip="Category" className="nav-link"><MdLocalDrink/></Link>
            </li>
            <li className={(location.pathname==="/admin/events")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/events" data-tip="Events" className="nav-link"><BsFillCalendarEventFill/></Link>
            </li>
            <li className={(location.pathname==="/admin/blogs")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/blogs" data-tip="Blogs" className="nav-link"><BiNotepad/></Link>
            </li>
            <li className={(location.pathname==="/admin/coupon")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/coupon" data-tip="Coupon" className="nav-link"><BsTagFill/></Link>
            </li>
            <li className={(location.pathname==="/admin/banner")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/banner" data-tip="Banner" className="nav-link"><BsFillImageFill/></Link>
            </li>
            <li className={(location.pathname==="/admin/review")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/review" data-tip="Review" className="nav-link"><AiFillStar/></Link>
            </li>
            <li className={(location.pathname==="/admin/reports")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/reports" data-tip="Reports" className="nav-link"><AiOutlineBarChart/></Link>
            </li>
            <li className={(location.pathname==="/admin/notification")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/notification" data-tip="Notification"  className="nav-link"><AiFillBell/></Link>
            </li>
            <li className={(location.pathname==="/admin/tax" || location.pathname === "/admin/addEvent")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/tax" data-tip="Tax" className="nav-link"><FaCommentDollar/></Link>
            </li>
            <li className={(location.pathname==="/admin/faqs")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/faqs" data-tip="FAQs"className="nav-link"><AiFillQuestionCircle/></Link>
            </li>
            <li className={(location.pathname==="/admin/settings")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/admin/settings" data-tip="Settings" className="nav-link"><AiFillSetting/></Link>
            </li>
            <ReactToolTip/>
            <Outlet/>
        </>
    )
}
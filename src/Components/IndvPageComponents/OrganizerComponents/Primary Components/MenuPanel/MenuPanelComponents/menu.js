import ReactToolTip from "react-tooltip";

import {useLocation} from "react-router-dom";
import {AiFillSetting,AiFillQuestionCircle,AiFillBell,AiTwotonePieChart,AiFillStar,AiOutlineBarChart,AiOutlineComment} from "react-icons/ai";
import {BsFillImageFill,BsFillHouseDoorFill,BsTable,BsFillCalendarEventFill,BsTagFill} from "react-icons/bs";
import {MdReportProblem} from "react-icons/md";

import {Link,Outlet} from "react-router-dom";

export const MenuLarge=()=>{
    const location=useLocation();
    return(
        <>
            <li className={(location.pathname==="/organizer/dashboard")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/dashboard" className="nav-link"><AiTwotonePieChart/> <span> Dashboard </span> </Link>
            </li>
            <li className={(location.pathname==="/organizer/role")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/role" className="nav-link"><BsFillHouseDoorFill/><span> Role </span></Link>
            </li>
            <li className={(location.pathname==="/organizer/orders")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/orders" className="nav-link"><BsTable/><span> Orders </span></Link>
            </li>
            <li className={(location.pathname==="/organizer/events")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/events" className="nav-link"><BsFillCalendarEventFill/><span> Events </span></Link>
            </li>
            <li className={(location.pathname==="/organizer/coupon")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/coupon" className="nav-link"><BsTagFill/><span> Coupon </span></Link>
            </li>
            <li className={(location.pathname==="/organizer/review")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/review" className="nav-link"><AiFillStar/><span> Review </span></Link>
            </li>
            <li className={(location.pathname==="/organizer/complaints")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/complaints" className="nav-link"><MdReportProblem/><span> Complaints </span></Link>
            </li>
            <li className={(location.pathname==="/organizer/reports")?"nav-item selectedLg":"nav-item"}>
                <Link to="/organizer/reports" className="nav-link"><AiOutlineBarChart/><span> S.Report </span></Link>
            </li>
            <Outlet/>
        </>
    )
}

export const MenuSmall=()=>{
    const location=useLocation();
    return(
        <>
            <li className={(location.pathname==="organizer/dashboard")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link data-tip="Dashboard" to="/organizer/dashboard" className="nav-link"><AiTwotonePieChart/></Link>
            </li>
            <li className={(location.pathname==="/organizer/role")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/role" data-tip="Role" className="nav-link"><BsFillHouseDoorFill/></Link>
            </li>
            <li className={(location.pathname==="/organizer/orders")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/orders" data-tip="Orders" className="nav-link"><BsTable/></Link>
            </li>
            <li className={(location.pathname==="/organizer/events")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/events" data-tip="Events" className="nav-link"><BsFillCalendarEventFill/></Link>
            </li>
            <li className={(location.pathname==="/organizer/coupon")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/coupon" data-tip="Coupon" className="nav-link"><BsTagFill/></Link>
            </li>
            <li className={(location.pathname==="/organizer/review")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/review" data-tip="Review" className="nav-link"><AiFillStar/></Link>
            </li>
            <li className={(location.pathname==="/organizer/complaints")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/complaints" data-tip="Complaints" className="nav-link"><MdReportProblem/></Link>
            </li>
            <li className={(location.pathname==="/organizer/reports")?"nav-item navSml selectedSml":"nav-item navSml"}>
                <Link to="/organizer/reports" data-tip="Reports" className="nav-link"><AiOutlineBarChart/></Link>
            </li>
            <ReactToolTip/>
            <Outlet/>
        </>
    )
}
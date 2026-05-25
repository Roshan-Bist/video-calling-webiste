import {Route,Routes,Outlet,BrowserRouter} from "react-router-dom";

import ODashboard from "../../Secondary Components/Dashboard/dashboard";
import ORole from "../../Secondary Components/Role/role";
 import OOrders from "../../Secondary Components/Orders/orders";
import OEvents from "../../Secondary Components/Events/events";
import OCoupon from "../../Secondary Components/Coupon/coupon";
import OReview from "../../Secondary Components/Review/review";
import OReports from "../../Secondary Components/Reports/reports";
import OUpdateProfileForm from "../../Secondary Components/NoMenuComponents/updateProfileForm";
import OSettlementReport from "../../Secondary Components/SettlementReport/settlementReport";

const DisplayPanel=()=>{
    return (
        <Routes>
            <Route path="/dashboard" element={<ODashboard/>}/>
            <Route path="/role" element={<ORole/>}/>
            <Route path="/orders" element={<OOrders/>}/>
            <Route path="/events" element={<OEvents/>}/>
            <Route path="/coupon" element={<OCoupon/>}/>
            <Route path="/review" element={<OReview/>}/>
            <Route path="/complaints" element={<OReports/>}/>
            <Route path="/profileUpdate" element={<OUpdateProfileForm/>}/>
            <Route path="/reports" element={<OSettlementReport/>}/>
        </Routes>
    )
}
export default DisplayPanel;
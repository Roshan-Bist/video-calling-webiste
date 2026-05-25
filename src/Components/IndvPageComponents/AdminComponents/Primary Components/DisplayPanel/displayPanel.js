import { Route, Routes, Outlet } from "react-router-dom";

import ADashboard from "../../Secondary Components/Dashboard/dashboard";
import ARole from "../../Secondary Components/Role/role";
import AUsers from "../../Secondary Components/Users/users";
import AOrganizers from "../../Secondary Components/Organizers/organizers";
import AOrders from "../../Secondary Components/Orders/orders";
import ACategory from "../../Secondary Components/Category/category";
import AEvents from "../../Secondary Components/Events/events";
import ABlogs from "../../Secondary Components/Blogs/blogs";
import ACoupon from "../../Secondary Components/Coupon/coupon";
import ABanner from "../../Secondary Components/Banner/banner";
import AReview from "../../Secondary Components/Review/review";
import AReports from "../../Secondary Components/Reports/reports";
import ANotification from "../../Secondary Components/Notification/notification";
import ATax from "../../Secondary Components/Tax/tax";
import AFaqs from "../../Secondary Components/FAQs/faqs";
import ASettings from "../../Secondary Components/Settings/settings";
import AAddEventPage from "../../Secondary Components/Events/EventComponents/addEventPage";
import AUpdateProfileForm from "../../Secondary Components/NoMenuComponents/updateProfileForm";
import AInfoShowingPage from "../../../SystemComponents/InfoShowingPage/infoShowingPage";
import AEditEventPage from "../../Secondary Components/Events/EventComponents/editEventPage";

const DisplayPanel = () => {
    return (
        <Routes>
            <Route path="/admin/dashboard" element={<ADashboard />} />
            <Route path="/admin/role" element={<ARole />} />
            <Route path="/admin/users" element={<AUsers />} />
            <Route path="/admin/invoice" element={<AOrders />} />
            <Route path="/admin/organizers" element={<AOrganizers />} />
            <Route path="/admin/category" element={<ACategory />} />
            <Route path="/admin/events" element={<AEvents />} />
            <Route path="/admin/addEvent" element={<AAddEventPage/>}/>
            <Route path="/admin/blogs" element={<ABlogs />} />
            <Route path="/admin/coupon" element={<ACoupon />} />
            <Route path="/admin/banner" element={<ABanner />} />
            <Route path="/admin/review" element={<AReview />} />
            <Route path="/admin/reports" element={<AReports />} />
            <Route path="/admin/notification" element={<ANotification />} />
            <Route path="/admin/tax" element={<ATax />} />
            <Route path="/admin/faqs" element={<AFaqs />} />
            <Route path="/admin/settings" element={<ASettings />} />
            <Route path="/admin/profileUpdate" element={<AUpdateProfileForm/>}/>
            <Route path="/admin/infoShowing" element={<AInfoShowingPage data={["This" , "is" , "info"]} number={0}/>}/>
            <Route path="/admin/editEvent/:id" element={<AEditEventPage/>}/>
        </Routes>
    )
}
export default DisplayPanel;
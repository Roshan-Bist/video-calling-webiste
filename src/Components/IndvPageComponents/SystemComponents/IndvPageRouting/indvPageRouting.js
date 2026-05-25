import { Route, Routes, Navigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
 
//Admin components
import { AIndvPageCompLayout } from "../IndvComponentsLayout/indvComponentsLayout";
import { fetchIndvOrganizer , fetchOrganizerTicket} from "../ShareableComponents/CrudPerformers/fetchData";
import {fetchIndvAdmin} from "../ShareableComponents/CrudPerformers/fetchData";

import oinfoContext from "../../OrganizerComponents/Secondary Components/CommonComponents/Contexts/organizerInfo/infoContext";
import ainfoContext from "../../AdminComponents/Secondary Components/CommonComponents/Contexts/adminInfo/infoContext"

import ADashboard from "../../AdminComponents/Secondary Components/Dashboard/dashboard";
import ARole from "../../AdminComponents/Secondary Components/Role/role";
import AUsers from "../../AdminComponents/Secondary Components/Users/users";
import AOrganizers from "../../AdminComponents/Secondary Components/Organizers/organizers";
import AOrders from "../../AdminComponents/Secondary Components/Orders/orders";
import ACategory from "../../AdminComponents/Secondary Components/Category/category";
import AEvents from "../../AdminComponents/Secondary Components/Events/events";
import ABlogs from "../../AdminComponents/Secondary Components/Blogs/blogs";
import ACoupon from "../../AdminComponents/Secondary Components/Coupon/coupon";
import ABanner from "../../AdminComponents/Secondary Components/Banner/banner";
import AReview from "../../AdminComponents/Secondary Components/Review/review";
import AReports from "../../AdminComponents/Secondary Components/Reports/reports";
import ANotification from "../../AdminComponents/Secondary Components/Notification/notification";
import ATax from "../../AdminComponents/Secondary Components/Tax/tax";
import AFAQs from "../../AdminComponents/Secondary Components/FAQs/faqs";
import ASettings from "../../AdminComponents/Secondary Components/Settings/settings";
import AAddEventPage from "../../AdminComponents/Secondary Components/Events/EventComponents/addEventPage";
import AInfoShowingPage from "../InfoShowingPage/infoShowingPage";
import AEditEventPage from "../../AdminComponents/Secondary Components/Events/EventComponents/editEventPage";

import AUpdateProfileForm from "../../AdminComponents/Secondary Components/NoMenuComponents/updateProfileForm";


//organizer component
import { OIndvPageCompLayout } from "../IndvComponentsLayout/indvComponentsLayout";
import ODashboard from "../../OrganizerComponents/Secondary Components/Dashboard/dashboard";
import ORole from "../../OrganizerComponents/Secondary Components/Role/role";
import OOrders from "../../OrganizerComponents/Secondary Components/Orders/orders";
import OEvents from "../../OrganizerComponents/Secondary Components/Events/events";
import OCoupon from "../../OrganizerComponents/Secondary Components/Coupon/coupon";
import OReview from "../../OrganizerComponents/Secondary Components/Review/review";
import OReports from "../../OrganizerComponents/Secondary Components/Reports/reports";
import OUpdateProfileForm from "../../OrganizerComponents/Secondary Components/NoMenuComponents/updateProfileForm";
import OSettlementReport from "../../OrganizerComponents/Secondary Components/SettlementReport/settlementReport";

export const AdminRouting = () => {
    const context = useContext(ainfoContext);
    const [loading,setLoading]=useState(true);

    console.log(context);

    useEffect(()=>{
        const fetchInfo=async ()=>{
            if(context.adminPersonnelId!==""){
                const adminInfo=await fetchIndvAdmin(context.adminPersonnelId);
                // const ticketInfo=await fetchOrganizerTicket(context.organizerPersonnelId);
                await context.setAdminInfo(adminInfo);
                // await context.setTicketInfo(ticketInfo);
                await setLoading(false);
            }
        }
        fetchInfo();
    },[context.adminPersonnelId])

    if (!loading) {
    return (
        <Routes>
            <Route path="/" element={<AIndvPageCompLayout />}>
                <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
                <Route path="/admin/dashboard" element={ADashboard} />
                <Route path="/admin/role" element={ARole} />
                <Route path="/admin/users" element={AUsers} />
                <Route path="/admin/organizers" element={AOrganizers} />
                <Route path="/admin/invoice" element={AOrders} />
                <Route path="/admin/category" element={ACategory} />
                <Route path="/admin/events" element={AEvents} />
                <Route path="/admin/addEvent" element={AAddEventPage}/>
                <Route path="/admin/blogs" element={ABlogs} />
                <Route path="/admin/coupon" element={ACoupon} />
                <Route path="/admin/banner" element={ABanner} />
                <Route path="/admin/review" element={AReview} />
                <Route path="/admin/reports" element={AReports} />
                <Route path="/admin/notification" element={ANotification} />
                <Route path="/admin/tax" element={ATax} />
                <Route path="/admin/faqs" element={AFAQs} />
                <Route path="/admin/settings" element={ASettings} />
                <Route path="/admin/profileUpdate" element={AUpdateProfileForm}/>
                <Route path="/admin/infoShowing" element={AInfoShowingPage}/>
                <Route path="/admin/editEvent/:id" element={AEditEventPage}/>
            </Route>
        </Routes>
    )

  }

}

export const OrganizerRouting = () => {

    const context = useContext(oinfoContext);
    const [loading,setLoading]=useState(true);

    console.log(context);

    useEffect(()=>{
        const fetchInfo=async ()=>{
            if(context.organizerPersonnelId!==""){
                const organizerInfo=await fetchIndvOrganizer(context.organizerPersonnelId);
                const ticketInfo=await fetchOrganizerTicket(context.organizerPersonnelId);
                await context.setOrganizerInfo(organizerInfo);
                await context.setTicketInfo(ticketInfo);
                await setLoading(false);
            }
        }
        fetchInfo();
    },[context.organizerPersonnelId])

    if (!loading) {
        return (
            <Routes>
                <Route path="/organizer" element={<OIndvPageCompLayout />}>
                    <Route path="/organizer" element={<Navigate to="/organizer/dashboard" />} />
                    <Route path="/organizer/dashboard" element={ODashboard} />
                    <Route path="/organizer/role" element={ORole} />
                    <Route path="/organizer/orders" element={OOrders} />
                    <Route path="/organizer/events" element={OEvents} />
                    <Route path="/organizer/coupon" element={OCoupon} />
                    <Route path="/organizer/review" element={OReview} />
                    <Route path="/organizer/complaints" element={OReports} />
                    <Route path="/organizer/profileUpdate" element={OUpdateProfileForm}/>
                    <Route path="/organizer/reports" element={OSettlementReport}/>
                </Route>
            </Routes>
        )
    }
}


export const UserRouting = () => {

}


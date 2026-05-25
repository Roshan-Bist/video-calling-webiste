import { serverUrl } from "../../../../CommonPageComponents/Globals/globals";

//Event only fetchers
export const fetchAllEvents = async (page,searchPattern,searchField) => {
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/events?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/events?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/events`);
        return dataPromise.json();
    }
}
export const fetchAllDataNumber=async (midUrl,category)=>{
    if(category){
        const dataPromise=await fetch(`${serverUrl}/api/V1/${midUrl}/number?category=${category}`); //api/V1/users/number
        return dataPromise.json();         
    }
    const dataPromise=await fetch(`${serverUrl}/api/V1/${midUrl}/number`); //api/V1/users/number
    return dataPromise.json();      
}
export const fetchAllEventsOfOrganizer = async (organizerId) => {
    const dataPromise = await fetch(`${serverUrl}/api/V1/events/organizerEvent/${organizerId}`);
    return dataPromise.json();
}
export const fetchOrganizerFollowers= async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/organizer/followers/${id}`);
    return dataPromise.json();
}
export const fetchCountryEvents=async (country)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events?country=${country}`)
    return dataPromise.json();
}
export const fetchStatusEvents=async (status) =>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events/status/${status}`)
    return dataPromise.json();
}
export const fetchStatusEventsOfOrganizer = async (organizerId, status) => {
    const dataPromise = await fetch(`${serverUrl}/api/V1/events/organizer/${organizerId}/status/${status}`);
    return dataPromise.json();
  };
export const fetchIndvEvent=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events/${id}`);
    return dataPromise.json(); 
}
export const fetchIndvEventAdmin=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events/admin/organizerEvent/${id}`);
    return dataPromise.json();
}
export const fetchRecentEvents=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events?limit=10`);
    return dataPromise.json();
}
export const fetchRecentEventsOfOrganizer = async (organizerId)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events/organizerEvent/${organizerId}?limit=10`);
    return dataPromise.json(); 
}


//role fetcher
export const fetchAllRoles=async (page,searchPattern,searchField)=>{
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/role?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/role?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/system/role`);
        return dataPromise.json();
    }
}
export const fetchIndvRoles=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/system/role/${id}`);
    return dataPromise.json();
}


//Fetch organizers
export const fetchIndvOrganizer=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/organizer/${id}`);
    return dataPromise.json();
}

//Fetch Admin
export const fetchIndvAdmin=async (id)=>{
    console.log(id);
    const dataPromise=await fetch(`${serverUrl}/api/V1/admin/${id}`);
    return dataPromise.json();
}

//Fetch ticket
export const fetchOrganizerTicket=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/organizer/paidticket/organizer-ticket/${id}`);
    return dataPromise.json();
}

export const fetchEventTicket=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/organizer/freeticket/search-free-ticket-ofevent/${id}`);
    return dataPromise.json();
}


//application details fetcher
export const fetchApplicationDetails=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/application/details`);
    return dataPromise.json();
} 

//Fetching individual things
export const fetchSystem=async (comp,page,searchPattern,searchField)=>{

    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/${comp}?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/${comp}?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/system/${comp}`);
        return dataPromise.json();
    }
}
//user
export const fetchAllUsers = async (page,searchPattern,searchField) => {
    if (page && searchPattern && searchField) {
        const dataPromise = await fetch(`${serverUrl}/api/V1/users?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if (page && !searchPattern && !searchField) {
        const dataPromise = await fetch(`${serverUrl}/api/V1/users?page=${page}`);
        return dataPromise.json();
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/users`);
        return dataPromise.json();
    }
}
export const fetchIndvUser=async(id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/users/${id}`);
    return dataPromise.json();
}

export const fetchLastSix=async(events)=>{
    if(events){
        const dataPromise=await fetch(`${serverUrl}/api/V1/events?lastSix=true`);
        return dataPromise.json();    
    } 
    else{
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/customers?lastSix=true`);
        return dataPromise.json();
    }
} 
export const fetchLastSixOrganizer=async (id)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/events?organizer=${id}&lastSix=true`);
    return dataPromise.json();    
}

export const fetchAllCategories=async (page,category,searchPattern,searchField)=>{
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/events/category?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}&category=${category}`);
        console.log("I have been called");
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/events/category?page=${page}&category=${category}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/events/category?category=${category}`);
        return dataPromise.json();
    }
}

export const fetchAllDetailEvents=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/detailEvents`);
    return dataPromise.json();
}
//fetch for Coupon
export const fetchAllCoupon=async (page,searchPattern,searchField)=>{
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/coupon/All?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/coupon/All?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/coupon/All`);
        return dataPromise.json();
    }
}
export const fetchAllCouponOfOrganizer = async(organizerId) =>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/coupon/organizerCoupons/${organizerId}`);
    return dataPromise.json();
}
export const fetchAllBanner=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/banner`);
    return dataPromise.json();
}

//fetch data for Review
export const fetchAllReviews=async (page,searchPattern,searchField)=>{
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/reviews/All-review?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/reviews/All-review?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/reviews/All-review`);
        return dataPromise.json();
    }
}
export const fetchAllReviewsOfOrganizer=async (organizerId)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/reviews/OrganizerEventReviews/${organizerId}`);
    return dataPromise.json();
}

//fetch Blogs
export const fetchAllBlogs = async (page,searchPattern,searchField)=>{
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/blog/All-blogs?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/system/blog/All-blogs?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/system/blog/All-blogs`);
        return dataPromise.json();
    }

}



export const fetchAllTax=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/tax/All`);
    return dataPromise.json();
}
export const fetchAllFeedback=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/feedback`);
    return dataPromise.json();
}
export const fetchAllFAQs=async ()=>{
    const dataPromise=await fetch(`${serverUrl}/faq`);
    return dataPromise.json();
}

//fetch for orders
export const fetchAllOrders = async(page,searchPattern,searchField) =>{
    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/invoice/All?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/invoice/All?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/invoice/All`);
        return dataPromise.json();
    }
}
export const fetchAllOrdersOfOrganizer = async(organizerId) =>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/invoice/InvoiceOfOrganizer/${organizerId}`);
    return dataPromise.json(); 
}

//fetch for Total number of ticket sold and Total ticket created for events,
export const fetchSoldTickets = async(organizerId) =>{
  const dataPromise = await fetch(`${serverUrl}/api/V1/Invoice?organizerId=${organizerId}`);
  const soldtickets = await dataPromise.json();

  // Calculate the total number of tickets
  let totalSoldTickets = 0;
    soldtickets.forEach((ticket) => {
    totalSoldTickets += ticket.numberOfTickets;
  });

  // Add the totalTickets property to each order
//   const TotalNumberOfSoldTickets = soldtickets.map((ticket) => ({
//     ...ticket,
//     totalSoldTickets,
//   }));

  return totalSoldTickets;
};
export const fetchAllTickets = async(organizerId) =>{
    const dataPromise = await fetch(`${serverUrl}/ticket/${organizerId}`);
    const tickets = await dataPromise.json();
  
    // Calculate the total number of tickets
    let totalTickets = 0;
    tickets.forEach((tickets) => {
      totalTickets += tickets.TicketQuantity;
    });
  
    // Add the totalTickets property to each order
    // const TotalNumberOfTickets = tickets.map((tickets) => ({
    //   ...tickets,
    //   totalTickets,
    // }));
  
    return totalTickets;
  };
//fetch for report
export const fetchAllReport=async ()=>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/reports/All`);
    return dataPromise.json();
}
export const fetchAllReportOfOrganizer = async(organizerId) =>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/reports/organizerReports/${organizerId}`);
    return dataPromise.json();
}

// Fetch data of Scanner
export const fetchAllScannerOfOrganizer = async(organizerId) =>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/scanner/OrganizerScanner/${organizerId}`);
    return dataPromise.json();
}

//Fetch all settlement reports
export const fetchAllSettlementReports= async (page,searchPattern,searchField)=>{

    if (page && searchPattern && searchField) {
        const dataPromise=await fetch(`${serverUrl}/api/V1/settlementReport/AllSettledReport?searchPattern=${searchPattern}&searchField=${searchField}&page=${page}`);
        return dataPromise.json();
    }
    else if(page && !searchPattern && !searchField){
        const dataPromise=await fetch(`${serverUrl}/api/V1/settlementReport/AllSettledReport?page=${page}`);
        return dataPromise.json();     
    }
    else {
        const dataPromise = await fetch(`${serverUrl}/api/V1/settlementReport/AllSettledReport`);
        return dataPromise.json();
    }
}

//Notification
export const fetchAllAdminNotifications=async (adminId)=>{
    const dataPromise=await fetch(`${serverUrl}/api/V1/notiMessage/${adminId}`);
    return dataPromise.json();
}
export const fetchAllRecieverNotifications=async (recieverId)=>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/notiMessage/reciever/${recieverId}`); 
    return dataPromise.json();
}
export const fetchAllChatMembers=async ()=>{
    const dataPromise = await fetch(`${serverUrl}/api/V1/notiMembers`); 
    return dataPromise.json();
}
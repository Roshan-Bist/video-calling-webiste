import { useState,useEffect,useContext } from "react";
import {fetchAllEventsOfOrganizer } from "../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import {addCoupon} from "../../../../SystemComponents/ShareableComponents/CrudPerformers/postData";
import infoContext from "../../../Secondary Components/CommonComponents/Contexts/organizerInfo/infoContext"


const AddCouponForm = ({setShowEditPopUp}) =>{
    const [code,setcode] = useState("");
    const [Name, setName]=useState("");
    const [Event,setEvent]=useState([]);
    const [selectEvent,setselectEvent] = useState("");
    const [Discount,setDiscount]=useState("");
    const [maxUsage,setmaxUsage]=useState("");
    const [description, setdescription]=useState("");
    const [startDate,setstartDate]=useState(new Date());
    const [endDate,setendDate] = useState(new Date());
    const [Status,setStatus] = useState("active");
    
    const context = useContext(infoContext);
    
    useEffect(()=>{
        fetchAllEventsOfOrganizer(context.organizerPersonnelId)
    .then(response => {
      const eventData = response.events;
    //   const eventArray = Array.isArray(eventData) ? eventData : []; // Convert to an array or assign an empty array if not an array
      setEvent(eventData);
    })
    .catch(error => {
      console.log(error);
    });
}, []);

    return (
        <form className="popUpForm" style={{ textAlign: "left" }}>
        
        <h5> Code <span className="text-danger"> * </span> </h5>
        <input type="text" onChange={(e)=>setcode(e.target.value)}/>
        
        <h5> Name <span className="text-danger"> * </span> </h5>
        <input type="text" onChange={(e)=>setName(e.target.value)}/>
        
        <h5> Event <span className="text-danger">*</span> </h5>
        
        <select onChange={(e) => setselectEvent(e.target.value)}>
        { Event.map((index) => (
        <option key = {index._id} value={index._id}>{ index.title } </option>
        ))}
        </select>


        <h5> Discount <span className="text-danger"> *</span> </h5>
        <input type="text" onChange ={(e) => setDiscount(e.target.value)}/>
        
        <h5> start Date <span className="text-danger"> * </span> </h5>
        <input type="date" onChange={(e)=>setstartDate(new Date(e.target.value))}/>
        
        <h5> end Date <span className="text-danger"> * </span> </h5>
        <input type ="date" onChange = {(e)=> setendDate(new Date(e.target.value))}/>

        <h5> Description <span className="text-danger"> * </span> </h5>
        <input type = "text" onChange={(e)=> setdescription(e.target.value)}/>
        {/** Fetch all the organizers */}
        {/* <select onChange={(e)=>setOrganizer(e.target.value)}>
            <option> 647c9c72bf1421ae6792aaea </option>
            <option> 647c9c72bf1421ae6792aaea </option>
        </select><br /> */}
        
        {/* <h5> Country <span className="text-danger"> * </span> </h5>
        <select onChange={(e)=>setCountry(e.target.value)}>
            {countries.map(country => (
                <option> {country}  </option>
            ))}
        </select><br /> */}
        
        <h5> Maximum use <span className="text-danger"> * </span> </h5>
        <input type="number" onChange={(e)=>setmaxUsage(e.target.value)}/>
        
        <h5> Status <span className="text-danger"> * </span> </h5>
        <select onChange={(e) => setStatus(e.target.value)}>
            <option value='active'> active </option>
            <option value='inactive'> inactive </option>
        </select><br />
        
        
        <button className="btn btn-success" onClick={(e) => {
            e.preventDefault();
            setShowEditPopUp(false);
            const data={
               code:code,
               name:Name,
               event:selectEvent,
               status:Status,
               discount:Discount,
               maxUsage:maxUsage,
               description:description,
               startDate:startDate,
               endDate: endDate
            }
            addCoupon(data);

        }}> Add Coupon </button>
        <button className="btn btn-danger" type="reset"> Discard </button>
    </form>
)
    }

export default AddCouponForm;
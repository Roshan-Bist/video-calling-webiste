import { BsPeopleFill } from "react-icons/bs";
import { AiFillMoneyCollect } from "react-icons/ai";
import { formValidators } from "../../../../../SystemComponents/FormValidators/formValidators";

const TicketDetails = ({ ticketPrice, setTicketPrice, ticketNumber, setTicketNumber, setShowEditPopUp, savedValues, ticketStartDate, setTicketStartDate,ticketEndDate,setTicketEndDate, ticketStartTime, setTicketStartTime, ticketEndTime, setTicketEndTime }) => {
    return (
        <form className="eventAdditionForm">
            <button className="btn btn-success ticketDetailsButton" onClick={(e) => {
                e.preventDefault();
                setShowEditPopUp(true)
            }}> Ticket Categories </button>
            <h6 className="greyDark boldIt marginTop"> NORMAL TICKET PRICE</h6>
            <div className="inputContainer">
                <input type="text" value={ticketPrice[0]} inputMode="numeric" className="priceEntry--event" onChange={(e) => {
                    const newArray = [...ticketPrice];
                    if (formValidators(3, e.target.value)) {
                        newArray[0] = e.target.value;
                        setTicketPrice(newArray);
                    }
                    console.log(newArray);
                }} />
                <div className="bg-success">
                    <AiFillMoneyCollect className="text-light" />
                </div>
            </div>
            <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>TOTAL NORMAL TICKETS </h6>
            <div className="inputContainer">
                <input type="text" value={ticketNumber[0]} inputMode="numeric" onChange={(e) => {
                    const newArray = [...ticketNumber];
                    if (formValidators(3, e.target.value)) {
                        newArray[0] = e.target.value;
                        setTicketNumber(newArray);
                    }
                }} className="priceEntry--event" />
                <div className="bg-success">
                    <BsPeopleFill className="text-light" />
                </div>
            </div>
            <div className="dateTimeInput">
                <div style={{ marginRight: 10 }}>
                    <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>START DATE </h6>
                    <div className="inputContainer">
                        <input type="date" value={ticketStartDate[0]} onChange={(e) => {
                            const newArray=[...ticketStartDate];
                            newArray[0]=e.target.value;
                            setTicketStartDate(newArray);
                        }} className="priceEntry--event" />
                    </div>
                </div>
                <div>
                    <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>START TIME </h6>
                    <div className="inputContainer">
                        <input type="time" value={ticketStartTime[0]} onChange={(e) => {
                            const newArray=[...ticketStartTime];
                            newArray[0]=e.target.value;
                            setTicketStartTime(newArray);
                        }} className="priceEntry--event" />
                    </div>
                </div>
            </div>
            <div className="dateTimeInput">
                <div style={{ marginRight: 10 }}>
                    <h6 className="greyDark boldIt"  style={{ marginTop: 10 }}>END DATE </h6>
                    <div className="inputContainer">
                        <input type="date" value={ticketEndDate[0] ? ticketEndDate[0] : ""} onChange={(e) => {
                            const newArray=[...ticketEndDate];
                            newArray[0]=e.target.value;
                            setTicketEndDate(newArray);
                        }} className="priceEntry--event" />
                    </div>
                </div>
                <div>
                    <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>END TIME </h6>
                    {console.log(ticketEndTime)}
                    <div className="inputContainer">
                        <input type="time" value={ticketEndTime[0] ? ticketEndTime[0] : ""} onChange={(e) => {
                            const newArray=[...ticketEndTime];
                            newArray[0]=e.target.value;
                            setTicketEndTime(newArray);
                        }} className="priceEntry--event" />
                    </div>
                </div>
            </div>

            {
                savedValues.map((sv, i) => (
                    <>
                        <h6 className="greyDark boldIt marginTop" style={{ textTransform: "uppercase" }}> {`${sv} TICKET PRICE`} </h6>
                        <div className="inputContainer">
                            <input type="text" inputMode="numeric" value={ticketPrice[i+1]} className="priceEntry--event" onChange={(e) => {
                                const newArray = [...ticketPrice];
                                if (formValidators(3, e.target.value)) {
                                    newArray[i + 1] = e.target.value;
                                    setTicketPrice(newArray);
                                }
                            }} />
                            <div className={i === 0 ? "bg-warning" : "bg-dark"}>
                                <AiFillMoneyCollect className="text-light" />
                            </div>
                        </div>
                        <h6 className="greyDark boldIt" style={{ marginTop: 10, textTransform: "uppercase" }}>{`TOTAL ${sv} TICKETS`} </h6>
                        <div className="inputContainer">
                            <input type="text" value={ticketNumber[i+1]} inputMode="numeric" className="priceEntry--event" onChange={(e) => {
                                const newArray = [...ticketNumber];
                                if (formValidators(3, e.target.value)) {
                                    newArray[i + 1] = e.target.value;
                                    setTicketNumber(newArray);
                                }
                            }} />
                            <div className={i === 0 ? "bg-warning" : "bg-dark"}>
                                <BsPeopleFill className="text-light" />
                            </div>
                        </div>

                        <div className="dateTimeInput" style={{marginTop:10}}>
                            <div style={{ marginRight: 10 }}>
                                <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>START DATE </h6>
                                <div className="inputContainer">
                                    <input type="date" value={ticketStartDate[i+1]} onChange={(e) => {
                                        const newArray=[...ticketStartDate];
                                        newArray[i+1]=e.target.value;
                                        setTicketStartDate(newArray);
                                    }} className="priceEntry--event" />
                                </div>
                            </div>
                            <div>
                                <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>START TIME </h6>
                                <div className="inputContainer">
                                    <input type="time" value={ticketStartTime[i+1]} onChange={(e) => {
                                        const newArray=[...ticketStartTime];
                                        newArray[i+1]=e.target.value;
                                        setTicketStartTime(newArray);
                                    }} className="priceEntry--event" />
                                </div>
                            </div>
                        </div>

                        <div className="dateTimeInput" style={{marginTop:10}}>
                            <div style={{ marginRight: 10 }}>
                                <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>END DATE </h6>
                                <div className="inputContainer">
                                    <input type="date" value={ticketEndDate[i+1]} onChange={(e) => {
                                        const newArray=[...ticketEndDate];
                                        newArray[i+1]=e.target.value;
                                        setTicketEndDate(newArray);
                                    }} className="priceEntry--event" />
                                </div>
                            </div>
                            <div>
                                <h6 className="greyDark boldIt" style={{ marginTop: 10 }}>END TIME </h6>
                                <div className="inputContainer">
                                    <input type="time" value={ticketEndTime[i+1]} onChange={(e) => {
                                        const newArray=[...ticketEndTime];
                                        newArray[i+1]=e.target.value;
                                        setTicketEndTime(newArray);
                                    }} className="priceEntry--event" />
                                </div>
                            </div>
                        </div>

                    </>

                ))

            }

        </form>
    )
}
export default TicketDetails;
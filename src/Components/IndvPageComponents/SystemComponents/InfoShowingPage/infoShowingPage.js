import CommonHeader from "../../AdminComponents/Secondary Components/CommonComponents/CommonHeader/commonHeader";

const InfoShowingPage=({data,number})=>{
    
    //Event created
    if (number === 0) {
        return (
            <>
                {data.map(index=>(
                    <h5> {index} </h5>
                ))}
            </>
        )
    }
}
export default InfoShowingPage;
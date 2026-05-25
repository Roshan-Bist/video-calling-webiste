import ReactQuill from "react-quill";

const EntryFormThree=({homePhone,setHomePhone,cellPhone,setCellPhone,zip,setZip,setEstDate,description,setDescription})=>{
    return(
        <>
            <h5 className="greyLight text-left"> Home phone : </h5> 
            <input type="text" value={homePhone} onChange={(e)=>setHomePhone(parseInt(e.target.value))}/><br/>
            <h5 className="greyLight text-left"> Cell phone : </h5>
            <input type="text" value={cellPhone} onChange={(e)=>setCellPhone(parseInt(e.target.value))}/><br/>
            <h5 className="greyLight text-left"> Zip address : </h5>
            <input type="text" value={zip} onChange={(e)=>setZip(parseInt(e.target.value))}/><br/>
            <h5 className="greyLight text-left"> Established date : </h5>
            <input type="date" onChange={(e)=>setEstDate(new Date(e.target.value))}/><br/>
            <h5 className="greyLight text-left"> Company description : </h5>
            <ReactQuill theme="snow" style={{height:150,marginTop:20}} value={description} onChange={setDescription}/>  
        </>
    )
}
export default EntryFormThree;
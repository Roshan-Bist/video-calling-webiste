const EntryFormFour=({billingAddress, setBillingAddress,jobTitle,setJobTitle})=>{
    return(
        <>
            <h5 className="greyLight text-left"> Your position in the company : </h5>
            <input type="text" value={jobTitle} onChange={(e)=>setJobTitle(e.target.value)}/>
            <h5 className="greyLight text-left"> Billing address : </h5>
            <input type="text" value={billingAddress} onChange={(e)=>setBillingAddress(e.target.value)}/>
        </>
    )
}

export default EntryFormFour;
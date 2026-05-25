const EmailPassword=({email,password,setEmail,setPassword})=>{
    return(
        <>
            <img src="/Demo/logo.png" style={{height:300,width:300,marginBottom:30}}/>
                
            <h5 className="greyLight text-left"> Email address : </h5>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <h5 className="greyLight text-left"> Enter password : </h5>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <h5 className="greyLight text-left"> Re-enter password : </h5>
            <input type="password"/>
        </>   
    )
}
export default EmailPassword;
export const URegister=()=>{
    return(
        <form>
            <input type="text" placeholder="Name" required/>
            <textarea placeholder="Description" required/>
            <input type="email" placeholder="Organization email" required/>
            <input type="password" placeholder="Set Password" required/>
            <input type="password" placeholder="Repeat password" required/>
            <label> Logo </label> <input type="submit" required/>
            <input type="date" placeholder="Established Date" required/>
            {/* Check for APIs for country and city*/ }
            <input type="text" placeholder="country" required/>
            <input type="text" placeholder="city" required/> 
            <button className="btn btn-success" onClick={(e)=>e.preventDefault()}> Submit </button>
        </form>
    )
}
export const ULogin=()=>{
    return(
        <form>
            <input type="email" placeholder="Email" required/>
            <input type="password" placeholder="Password" required/>
            <button className="btn btn-success" onClick={(e)=>e.preventDefault()}> Submit </button>
        </form>
    )
}
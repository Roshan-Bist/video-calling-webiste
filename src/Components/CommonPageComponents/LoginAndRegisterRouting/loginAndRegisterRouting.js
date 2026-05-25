import {Route, Routes} from "react-router-dom";

import {ARegister,ALogin} from "../LoginAndRegisterPage/AdminLoginRegister/adminLoginRegister";
import {ORegister,OLogin} from "../LoginAndRegisterPage/OrganizerLoginRegister/organizerLoginRegister";

const LoginAndRegisterRouting=()=>{
    return(
        <Routes>
            <Route path="/admin/login" element={<ALogin/>}/>
            <Route path = "/admin/register" element ={<ARegister/>}/>
            <Route path="/organizer/register" element={<ORegister/>}/>
            <Route path="/organizer/login" element={<OLogin/>}/>
        </Routes>
    )
}

export default LoginAndRegisterRouting;
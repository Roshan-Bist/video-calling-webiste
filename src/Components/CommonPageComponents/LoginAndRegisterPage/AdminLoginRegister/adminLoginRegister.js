import { useEffect, useState, useContext } from "react";
import {checkAdminSessions,loginAdmin} from "../API_Interactors/api_interactors";
import { Navigate, useNavigate } from "react-router-dom";

import toggleContext from "../../../IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";
import infoContext from "../../../IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/adminInfo/infoContext";

export const ARegister = () => {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-lg-6 col-md-6 col-12">
                </div>
            </div>
        </div>
    )
}

export const ALogin = () => {
    const [email, setEmail] = useState(" ");
    const [password, setPassword] = useState(" ");
    const [loginStatus, setLoginStatus] = useState(false);
    const [loading, setLoading] = useState(true);

    const context = useContext(toggleContext);
    const adminInfoContext=useContext(infoContext);
    const navigate=useNavigate();

    useEffect(() => {
        context.setStopNavigate(true);
        const sessionFetching = async () => {
            const session = await checkAdminSessions();
            if (session.sessionStatus) {
                context.setFromAdminLogin(true);
                setLoginStatus(true);
                await setLoading(false);
            }
            else await setLoading(false);
        }
        sessionFetching();
    }, [])

    const loginRequestSender = async () => {
        const data = {
            email: email,
            password: password
        }
        const response = await loginAdmin(data);
        console.log(response);
        if (response) {
            await context.setFromAdminLogin(response);
            const session = await checkAdminSessions();
            adminInfoContext.setAdminPersonnelId(session.id);
            await navigate("/admin/dashboard"); 
        }
    }


    if (loading) return <h5> Loading </h5>
    else {
        if (loginStatus) return <Navigate to="/admin/dashboard" />

        return (
            <div className="container-fluid" style={{ background: "white" }}>
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-12 formContainer">
                        <form>
                            <h1> Logo </h1>

                            <h2> Access  Your <b> Dashboard </b> </h2>
                            <label> Email : </label><br />
                            <input type="text" placeholder="your-email@gmail.com" onChange={(e) => setEmail(e.target.value)} /><br />
                            <label> Password : </label><br />
                            <input type="password" placeholder="Your password" onChange={(e) => setPassword(e.target.value)} /><br />
                            <div className="checkBoxContainer">
                                <span className="relative">
                                    <input type="checkbox" />
                                    <p> Remember Me </p>
                                </span>

                                <p className="underlineText" style={{ cursor: "pointer" }}> Forgot password? </p>
                            </div>
                            <button className="btn btn-success" onClick={async (e) => {
                                e.preventDefault();
                                loginRequestSender();
                                // const data = {
                                //     email: email,
                                //     password: password
                                // }
                            }}> Login as admin</button>
                            {/* 
                            <div className="poweredByContainer">

                                <h5 className="lightText relative">Powered by:</h5>

                            </div> */}
                        </form>
                    </div>
                    <div className="col-lg-6 col-md-6 col-12 image">

                    </div>
                </div>
            </div>
        )
    }
}

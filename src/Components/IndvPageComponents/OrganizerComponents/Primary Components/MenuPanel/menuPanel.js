import {useEffect,useRef,useContext} from "react";
import { MenuLarge,MenuSmall } from "./MenuPanelComponents/menu";

import toggleContext from "../../../AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";

import "../../../../../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./menuPanel.css"; 
import "../../../SystemComponents/ShareableComponents/scrollBar.css";

const MenuPanel=({collapse,bigDisplay})=>{  
    const menuRef=useRef(null);
    const context=useContext(toggleContext); 
    
    useEffect(()=>{
        if(menuRef.current!==null){
            if(collapse) menuRef.current.style.width="8.38%";
            else menuRef.current.style.width="16.70%";
        }
    },[menuRef,collapse])

    if(bigDisplay){
        return (
            <div ref={menuRef} className="menuContainer">
                <h1 className="logo" style={{marginBottom:20,marginTop:10}}> {context.applicationName} </h1> {/** Add icon */}
                <h5 className="greyLight"> MENUS </h5>
                <ul className="nav flex-column">
                    {collapse?(<MenuSmall/>):(<MenuLarge/>)}
                </ul>
            </div>
        )
    }
    else{
        const smlClassname=(collapse)?"menuContainer invisibleX":"menuContainer visibleX";
        return (
            <div className={smlClassname} style={{zIndex:4,transformOrigin:"left",transition:".5s ease-in-out",width:200}}>
                <h1 className="logo" style={{marginBottom:20,marginTop:10}}> {context.applicationName} </h1> {/** Add icon */}
                <h5 className="greyLight"> MENUS </h5>
                <ul className="nav flex-column">
                    <MenuLarge/>
                </ul>
            </div>
        )
    }
}
 
export default MenuPanel;
import {CgWebsite} from "react-icons/cg"; //0
import {FaIndustry,FaSms,FaUserCog} from "react-icons/fa"; //1 and 6 and 8
import {MdDomainVerification} from "react-icons/md"//2
import {AiFillDollarCircle} from "react-icons/ai"//3
import {BsMailbox2} from "react-icons/bs";//4
import {AiFillPushpin} from "react-icons/ai";//5
import {FiMap} from "react-icons/fi";//7

const IconChooser=({number})=>{
    if (number===0) return <CgWebsite/>
    else if(number===1) return <FaIndustry/>
    else if(number===2) return <MdDomainVerification/>
    else if(number===3) return <AiFillDollarCircle/>
    else if(number===4) return <BsMailbox2/>
    else if(number===5) return <AiFillPushpin/>
    else if(number===6) return <FaSms/>
    else if(number===7) return <FiMap/>
    else if(number===8) return <FaUserCog/>
}
export default IconChooser;
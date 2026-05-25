const sortOnMonth=(monthValue)=>{
    alert(monthValue);
}
const getAll=()=>{
    alert("You want all");
}
const MonthsPopup=({popupClass})=>{
    return(
        <div className={popupClass}>
            <ul className="nav flex-column">
                <li className="nav-item selected" onClick={()=>getAll()}>
                    <p> All </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(1)}>
                    <p> January </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(2)}>
                    <p> Febuary </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(3)}>
                    <p> March </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(4)}>
                    <p> April </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(5)}>
                    <p> May </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(6)}>
                    <p> June </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(7)}>
                    <p> July </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(8)}>
                    <p> August </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(9)}>
                    <p> September </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(10)}>
                    <p> October </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(11)}>
                    <p> November </p>
                </li>
                <li className="nav-item" onClick={()=>sortOnMonth(12)}>
                    <p> December </p>
                </li>
            </ul>
        </div>
    )
}
export default MonthsPopup;
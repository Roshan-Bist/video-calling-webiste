import { useEffect,useState } from "react";
import { AiOutlinePlusCircle } from "react-icons/ai";

const Banners = ({bannerUrls,bannerFiles,setBannerFiles,setBannerUrls,bannersAdded,setBannersAdded,bannerNumber,setBannerNumber}) => {

    const onBannerChange=(event,index)=>{
        const newArray=[...bannerUrls];
        const newArray2=[...bannerFiles];
        newArray[index]=URL.createObjectURL(event.target.files[0]);
        newArray2[index]=event.target.files[0];
        setBannerFiles(newArray2);
        setBannerUrls(newArray); 
    }

    useEffect(()=>{
        if (bannersAdded.length < bannerNumber) {
            for (let i = bannersAdded.length; i < bannerNumber; i++) {
                const newArray=[...bannerUrls];
                newArray.push(" "); 
                setBannerUrls(newArray);
                setBannerFiles(newArray);
                setBannersAdded([...bannersAdded, false]);
            }
        }
        else if (bannersAdded.length > bannerNumber) {
            const newArray = bannersAdded.slice(0, bannerNumber);
            const newArray2=bannerUrls.slice(0,bannerNumber);
            const newArray3=bannerFiles.slice(0,bannerNumber);
            setBannerUrls(newArray2);
            setBannersAdded(newArray);
            setBannerFiles(newArray3);
        }
    },[bannerNumber])

    return (
        <form className="eventAdditionForm">
            <h6 className="greyDark boldIt"> NUMBER OF BANNERS </h6>
            <input type="number" value={bannerNumber} className="marginBottom40" min={0} max={5} onChange={(e) => setBannerNumber(e.target.value)} />
            {Array.from({ length: bannerNumber }, (_, index) => (
                <div className="bannerContainer marginBottom" style={bannerUrls[index] ? { background: `url(${bannerUrls[index]})` } : {}}>
                    <label key={index} className="fileType">
                        <div className="fileUpload">
                            <AiOutlinePlusCircle className="plusIcon" />
                        </div>
                        <input type="file" className="noBorder" onChange={(e) => onBannerChange(e, index)} />
                    </label>
                </div>
            ))}
        </form>
    )
}
export default Banners;
import ReactQuill from "react-quill";
export const MovieInputFields = ({artists,setArtists,cast,setCast,crew,setCrew, summary,setSummary}) => {
    
    return (
        <>
            <h5 className="greyDark boldIt marginTop"> MOVIE FIELDS</h5>
            <h6 className="greyDark boldIt"> ARTISTS </h6>
            <input type="text" placeholder="Artist names" onChange={(e)=>setArtists(e.target.value)} value={artists}/>
            <h6 className="greyDark boldIt marginTop10"> CASTING </h6>
            <input type="text" placeholder="Cast names" onChange={(e)=>setCast(e.target.value)} value={cast}/>
            <h6 className="greyDark boldIt marginTop10"> CREW </h6>
            <input type="text" placeholder="Crew names" onChange={(e)=>setCrew(e.target.value)} value={crew}/>
            <h6 className="greyDark boldIt marginTop10"> SUMMARY </h6>
            <ReactQuill theme="snow" value={summary} onChange={setSummary} style={{height:150}}/>  

        </>
    )
}

export const SportsInputFields = ({summary,setSummary,timeRemaining,setTimeRemaining}) => {
    
    return (
        <>
            <h5 className="greyDark boldIt marginTop"> SPORTS FIELDS </h5 >
            <h6 className="greyDark boldIt"> TIME REMAINING </h6>
            <input type="number" placeholder="Time remaining" onChange={(e)=>setTimeRemaining(e.target.value)} value={timeRemaining}/>
            <h6 className="greyDark boldIt marginTop10"> SUMMARY </h6>
            
            <ReactQuill theme="snow" value={summary} onChange={setSummary} style={{height:150}}/> 
        </>
    )
}

export const MusicInputFields = ({artists,setArtists,summary,setSummary}) => {
    return (
        <>
            <h5 className="greyDark boldIt marginTop"> MUSIC FIELDS</h5>
            <h6 className="greyDark boldIt"> ARTISTS </h6>
            <input type="text" placeholder="Artist names"  onChange={(e)=>setArtists(e.target.value)} value={artists}/>  
            <h6 className="greyDark boldIt marginTop10"> SUMMARY </h6>
            <ReactQuill theme="snow" value={summary} onChange={setSummary} style={{height:150}}/>   
        </>
    )
}
 
export const DefaultInputFields = ({artists,setArtists,cast,setCast,crew,setCrew, summary,setSummary}) => {
    
    return (
        <>
            <h5 className="greyDark boldIt marginTop"> OTHER FIELDS </h5>
            <h6 className="greyDark boldIt marginTop10"> ARTISTS </h6>
            <input type="text" placeholder="Artist names" onChange={(e)=>setArtists(e.target.value)} value={artists}/>
            <h6 className="greyDark boldIt marginTop10"> CASTING </h6>
            <input type="text" placeholder="Cast names" onChange={(e)=>setCast(e.target.value)} value={cast}/>
            <h6 className="greyDark boldIt marginTop10"> CREW </h6>
            <input type="text" placeholder="Crew names" onChange={(e)=>setCrew(e.target.value)} value={crew}/>
            <h6 className="greyDark boldIt marginTop10"> SUMMARY </h6>
            
            <ReactQuill theme="snow" value={summary} onChange={setSummary} style={{height:150}}/>
        </>
    )
}
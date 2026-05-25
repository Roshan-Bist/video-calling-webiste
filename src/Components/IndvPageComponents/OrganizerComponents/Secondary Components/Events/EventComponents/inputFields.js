import ReactQuill from "react-quill"

export const MovieInputFields = ({setArtists,setCast,setCrew, summary,setSummary}) => {
    
    return (
        <>
            <h4> Movie Edits </h4>
            <h5> Artists <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Artist names" onChange={(e)=>setArtists(e.target.value)}/>
            <h5> Casting <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Cast names" onChange={(e)=>setCast(e.target.value)}/>
            <h5> Crew <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Crew names" onChange={(e)=>setCrew(e.target.value)}/>
            <ReactQuill theme="snow" value={summary} onChange={setSummary}/> 
        </>
    )
}

export const SportsInputFields = ({summary,setSummary,setTimeRemaining}) => {
    
    return (
        <>
            <h4> Sports Edits </h4>
            <h5> Time Remaining: <span className="text-danger"> * </span> </h5>
            <input type="number" placeholder="Time remaining" onChange={(e)=>setTimeRemaining(e.target.value)}/>
            <ReactQuill theme="snow" value={summary} onChange={setSummary}/>
        </>
    )
}

export const MusicInputFields = ({setArtists}) => {
    return (
        <>
            <h4> Music fields </h4>
            <h5> Artists <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Artist names"  onChange={(e)=>setArtists(e.target.value)}/>     
        </>
    )
}

export const DefaultInputFields = ({setArtists,setCast,setCrew, summary,setSummary}) => {
    
    return (
        <>
            <h4> Other Edits </h4>
            <h5> Artists <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Artist names" onChange={(e)=>setArtists(e.target.value)}/>
            <h5> Casting <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Cast names" onChange={(e)=>setCast(e.target.value)}/>
            <h5> Crew <span className="text-danger"> * </span> </h5>
            <input type="text" placeholder="Crew names" onChange={(e)=>setCrew(e.target.value)}/>
            <ReactQuill theme="snow" value={summary} onChange={setSummary}/>
        </>
    )
}
import { serverUrl } from "../../../../CommonPageComponents/Globals/globals";

export const deleteEvent=async (id)=>{
    await fetch(`${serverUrl}/api/V1/events/${id}`,{method:"DELETE"});
}
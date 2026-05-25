export const registerOrganizer=async (data)=>{
    const url = `/api/V1/organizer/register`;

    const requestOptions = {
        method: 'POST',
        body: data
    };

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        return responseData;
    } catch (error) {
        console.error('Error:', error);
    }  
}

export const loginOrganizers = async (data) => {
    const url = `/api/V1/organizer/login`;

    const requestOptions = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        return responseData.loginStatus;
    } catch (error) {
        console.error('Error:', error);
    }
}


export const loginAdmin = async (data) => {
    const url = '/api/V1/admin/login';

    const requestOptions = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        return responseData.loginStatus;
    } catch (error) {
        console.error('Error:', error);
    }
}

export const checkAdminSessions=async ()=>{
    const sessionPromise=await fetch(`/api/V1/system/admin/session`,{credentials: "include"}); 
    return sessionPromise.json(); 
} 
export const checkOrganizerSessions = async()=>{
    const sessionPromise=await fetch(`/api/V1/system/organizer/session`,{credentials: "include"}); 
    return sessionPromise.json(); 
}
export const deleteSession=async (target)=>{
    const url = `/api/V1/system/session/${target}`; 

    const requestOptions = {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
    };

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        return responseData.destroyStatus;
    } catch (error) {
        console.error('Error:', error); 
    }    
}
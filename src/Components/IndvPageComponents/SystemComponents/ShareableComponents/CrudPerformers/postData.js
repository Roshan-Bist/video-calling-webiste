//Post and update data
import { serverUrl } from "../../../../CommonPageComponents/Globals/globals";

export const createRole = async (name, roles) => {
    const url = `${serverUrl}/api/V1/system/role`;

    const data = {
        name: name,
        role: roles
    }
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
        console.log(responseData);
    } catch (error) {
        console.error('Error:', error);
    }
}

export const addDeleteRoles = async (id, data, toAdd) => {
    const url = `${serverUrl}/api/V1/system/role/${id}`;

    const requestOptions = {
        method: `${toAdd ? 'PATCH' : 'DELETE'}`,
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ roles: data })
    };

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        console.log(responseData);
    } catch (error) {
        console.error('Error:', error);
    }
}

export const updateSettings = async (name, email, logo) => {
    const url = `${serverUrl}/api/V1/application/details`;

    const data = {}

    if (name !== "") data.applicationName = name;
    if (email !== "") data.appEmail = email;
    if (logo !== "") data.applicationLogo = logo;

    const requestOptions = {
        method: `PATCH`,
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        console.log(responseData);
    } catch (error) {
        console.error('Error:', error);
    }
}

export const addEvents = async (data) => {
    const url = `${serverUrl}/api/V1/events`;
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

export const validateEvents = async (data) => {
    const url = `${serverUrl}/api/V1/events/validate`;

    const requestOptions = {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    }

    try {
        const response = await fetch(url, requestOptions);
        const responseData = await response.json();
        if (responseData.validationStatus) return responseData.validationStatus;
        else return false;
    }
    catch (err) {
        console.log(err);
    }

}

export const updateEvent = async (id, data) => {
    const url = `${serverUrl}/api/V1/events/${id}`;
    const requestOptions = {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {

        const response = await fetch(url, requestOptions);

        const responseData = await response.json();

        return responseData;
    } catch (error) {

        console.error('Error:', error);

    }
}


export const updateEventMainImage = async (id, data) => {
    const url = `${serverUrl}/api/V1/events/mainImage/${id}`;

    const requestOptions = {
        method: 'PATCH',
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

export const updateEventBanner = async (id, data) => {
    const url = `${serverUrl}/api/V1/events/banner/${id}`;

    const requestOptions = {
        method: 'PATCH',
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

export const addCoupon = async (data) => {
    const url = `${serverUrl}/api/V1/coupon/create`;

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
        console.log(responseData);
    } catch (error) {
        console.error('Error:', error);
    }
}
export const addReport = async (data) => {
    const url = `${serverUrl}/api/V1/reports/reportTo-admin`;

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
        console.log(responseData);
    } catch (error) {
        console.error('Error:', error);
    }
}

export const updateOrganizerImage = async (id, query, data) => {

    const url = `${serverUrl}/api/V1/organizer/updateImage/${id}?imageType=${query}`;

    const requestOptions = {

        method: 'PATCH',

        body: data

    };

    try {

        const response = await fetch(url, requestOptions);

        const responseData = await response.json();

        console.log(responseData);

    } catch (error) {

        console.error('Error:', error);

    }

}

export const updateOrganizerDetails = async (id, data) => {
    const url = `${serverUrl}/api/V1/organizer/${id}`;
    const requestOptions = {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {

        const response = await fetch(url, requestOptions);

        const responseData = await response.json();

        console.log(responseData);

    } catch (error) {

        console.error('Error:', error);

    }

}

export const updateIndvUser = async (id, data) => {
    const url = `${serverUrl}/api/V1/users/${id}`;
    const requestOptions = {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {

        const response = await fetch(url, requestOptions);

        const responseData = await response.json();

        console.log(responseData);

    } catch (error) {

        console.error('Error:', error);

    }

}
export const updateAdminImage = async (id, query, data) => {

    const url = `${serverUrl}/api/V1/admin/updateImage/${id}?imageType=${query}`;

    const requestOptions = {

        method: 'PATCH',

        body: data

    };

    try {

        const response = await fetch(url, requestOptions);

        const responseData = await response.json();

        console.log(responseData);

    } catch (error) {

        console.error('Error:', error);

    }

}

export const updateAdminDetails = async (id, data) => {
    const url = `${serverUrl}/api/V1/admin/${id}`;
    const requestOptions = {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    };

    try {

        const response = await fetch(url, requestOptions);

        const responseData = await response.json();

        console.log(responseData);

    } catch (error) {

        console.error('Error:', error);

    }

}

export const sendAdminNotification = async (data) => {
    const url = `${serverUrl}/api/V1/settlementReport/sendAdminNotification`;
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

        console.log(responseData);

    } catch (error) {

        console.error('Error:', error);

    }
}

export const sendOrganizerOtp = async (data) => {
    const url = `${serverUrl}/api/V1/organizer/sendEmail`;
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

        return responseData;

    } catch (error) {

        console.error('Error:', error);

    }

}

export const verifyOtp = async (data) => {
    const url = `${serverUrl}/api/V1/organizer/verifyOtp`;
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
        
        return responseData;

    } catch (error) {

        console.error('Error:', error);

    }

}

export const addNotification = async (data) => {
    const url = `${serverUrl}/api/V1/notiMessage`; 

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
        console.log(responseData);
    } catch (error) {
        console.error('Error:', error);
    }
}






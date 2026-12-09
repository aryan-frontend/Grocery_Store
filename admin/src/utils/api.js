import axios from 'axios';
import Cookies from 'js-cookie';

const appUrl = process.env.NEXT_PUBLIC_APP_API_URL;

export const postData = async (url, formData) => {
    try {
        const response = await fetch(appUrl + url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${Cookies.get('accessToken')}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            const errorData = await response.json();
            return errorData;
        }

    } catch (error) {
        console.log('Error', error);
    }
};

export const fetchDataFromApi = async (url) => {
    try {
        const params = {
            headers: {
                'Authorization': `Bearer ${Cookies.get('accessToken')}`,
                'Content-Type': 'application/json',
            },
        }

        const { data } = await axios.get(appUrl + url, params)
        return data;

    } catch (error) {
        console.log(error);
        return error;
    }
}

export const uploadImage = async (url, updatedData) => {
    try {
        const token = Cookies.get("accessToken");

        if (!token) {
            throw new Error("Access token not found. Please login again.");
        }

        const response = await axios.post(
            appUrl + url,
            updatedData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;

    } catch (error) {
        console.log(
            "Upload API Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};

export const deleteImages = async (url, image) => {
    const params = {
        headers: {
            'Authorization': `Bearer ${Cookies.get('accessToken')}`,
            'Content-Type': 'application/json',
        },
    };

    const { res } = await axios.delete(appUrl + url, params);

    return res;
};

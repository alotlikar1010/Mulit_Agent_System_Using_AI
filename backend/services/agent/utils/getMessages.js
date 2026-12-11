import axios from "axios"
export const getMessages = async (conversationId) => {

    try {
        const chatServiceUrl = process.env.CHAT_SERVICE || process.env.CHAT_SERVICES;
        const { data } = await axios.get(`${chatServiceUrl}/get-messages/${conversationId}`);
        return data;
    }
    catch (error) {
        console.log(error);
    }

}
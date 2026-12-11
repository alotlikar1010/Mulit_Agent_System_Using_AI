import api from "../utils/axios"

export const getConversations = async () => {
    try {
        const { data } = await api.get("/api/chat/get-conversations")
        return data

        if (data == null) {
            console.log("No Records Found in the server")
        }
    } catch (error) {
        console.log(error)
        return []
    }
}
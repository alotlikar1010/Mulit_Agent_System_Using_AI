import { ChatGroq } from "@langchain/groq"
import { ChatOpenRouter } from "@langchain/openrouter";
const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
})

// const openrouter = new ChatOpenRouter({
//   model: "deepseek/deepseek-chat",
//   temperature: 0,
//   maxTokens: 1024
// });


export const getModel = async (agent) => {

    // if (agent == "chat")
    //     return groq
    // else if (agent == "search")
    //     return groq
    // else if (agent == "coding")
    //     return openrouter
    // else
        return groq
}
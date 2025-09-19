import axios from "axios";
import { baseURL, topic } from "@/libs/endpoints/endpoints";
import { TopicType } from "@/libs/types";


const addTopics = async (data: TopicType) => {
    try {
        const result = await axios.post(`${baseURL}/${topic}`, data, {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return result;
    }
    catch (error) {
        return error;
    }
}

const listTopics = async () => {
    try {
        const result = await axios.get(`${baseURL}/${topic}`);
        return result;
    } catch (error) {
        return error;
    }
}

const deleteTopic = async (id: string) => {
    try {
        const result = await axios.delete(`${baseURL}/${topic}?id=${id}`);
        return result;
    } catch (error) {
        return error;
    }
}

const singleTopic = async (id: string) => {
    try {
        const result = await axios.get(`${baseURL}/${topic}/${id}`);

        return result;
    } catch (error) {
        return error;
    }
}

const updateTopic = async (id: string, data: TopicType) => {
    try {
        const result = await axios.put(`${baseURL}/${topic}/${id}`, data, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        return result;
    } catch (error) {
        return error;
    }
};
const TopicService = {
    addTopics,
    listTopics,
    deleteTopic,
    singleTopic,
    updateTopic
}
export default TopicService;
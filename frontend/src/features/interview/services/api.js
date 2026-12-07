import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/interview`,
    withCredentials: true
});

// Generate new interview report
export const generateInterviewReport = async (formData) => {
    const response = await api.post("/", formData);
    return response.data;
};

// Get all reports of logged-in user
export const getMyReports = async () => {
    const response = await api.get("/my-reports");
    return response.data;
};

// Get one particular report
export const getInterviewReportById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

export default api;
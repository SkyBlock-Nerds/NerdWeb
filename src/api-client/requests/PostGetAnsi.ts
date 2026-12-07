import apiClient from "../AxiosInstance.ts";

const postGetAnsi = async (url: string, data: object): Promise<string> => {
    const response = await apiClient.post<string>(url, data, {
        responseType: "text",
    });

    return response.data;
};

export default postGetAnsi;

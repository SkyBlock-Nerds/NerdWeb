import apiClient from "../AxiosInstance.ts";
import AnsiRequest from "../api-models/generator/AnsiRequest.ts";

export const postGetHalfAnsi = async (data: AnsiRequest): Promise<string> => {
    const response = await apiClient.post<string>("/generator/ansi", data, {
        responseType: "text",
    });

    return response.data;
};

const postGetAnsi = async (url: string, data: object): Promise<string> => {
    const response = await apiClient.post<string>(url, data, {
        responseType: "text",
    });

    return response.data;
};

export default postGetAnsi;

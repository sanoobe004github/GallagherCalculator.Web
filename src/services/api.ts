
import axios from 'axios';

// API base URL - update this if the port changes
const API_BASE_URL = 'https://localhost:7196/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface CalculationRequest {
    probabilityA: number;
    probabilityB: number;
    function: number; // 0 for CombinedWith, 1 for Either (enum values)
}

export interface CalculationResponse {
    result: number;
    calculationDescription: string;
}

export const executeCalculation = async (request: CalculationRequest): Promise<CalculationResponse> => {
    try {
        const response = await apiClient.post<CalculationResponse>('/Calculator/calculate', request);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
            throw new Error(message);
        }
        throw new Error('An unexpected error occurred');
    }
};

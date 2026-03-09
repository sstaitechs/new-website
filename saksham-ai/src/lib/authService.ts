import { sign } from "crypto";
import axiosClient from "./apiClient"



export const authService = {
        login(data: { email: string, password: string }) {
                let res = axiosClient.post('/users/login', data);
                // console.log("Login response:", res);
                return res;
        },
        signup(data: { name: string, email: string, password: string }) {
                return axiosClient.post('/users/register', data);
        },
        logout() {
                return axiosClient.post('/auth/logout');
        }
}
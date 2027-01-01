import Cookies from "js-cookie";
import type { QueryFunctionContext } from "@tanstack/react-query"
import axios from "axios";

const instance = axios.create({
    baseURL: "http://127.0.0.1:8000/api/v1",
    withCredentials: true,
    });

export const getRooms = async () => 
    instance.get("/rooms/").then((response) => response.data);

export const getRoom = (queryKey: QueryFunctionContext) => {
    const roomPk = queryKey.queryKey[1];

    console.log("Requested room PK:", roomPk);

    return instance
        .get(`/rooms/${roomPk}`)
        .then(response => response.data);
};

export const getRoomReviews = (queryKey: QueryFunctionContext) => {
    const roomPk = queryKey.queryKey[1];

    return instance
        .get(`/rooms/${roomPk}/reviews`)
        .then(response => response.data);
};

export const getMe = async () => 
    instance.get("/users/me/").then((response) => response.data);

export const LogIn = async (username: string, password: string) =>
    instance.post("/users/login/", { username, password }, {
        headers: {
            "X-CSRFToken": Cookies.get("csrftoken") || "",
        },
    })
    .then((response) => response.data);

export const LogOut = async () =>
    instance.post("/users/logout/", null, {
        headers: {
            "X-CSRFToken": Cookies.get("csrftoken") || "",
        },
    })
    .then((response) => response.data);

export const githubLogin = async (code: string) =>
    instance.post("/users/github-login/", { code }, {
        headers: {
            "X-CSRFToken": Cookies.get("csrftoken") || "",
        },
    })
    .then((response) => response.status);
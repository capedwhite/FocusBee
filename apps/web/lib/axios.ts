import axios from "axios"

export const api = axios.create({
  baseURL: "http://localhost:4000/",

  // VERY IMPORTANT
  // sends cookies automatically
  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
})
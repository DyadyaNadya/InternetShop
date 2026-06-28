import axios from "axios";

const $host = axios.create({
    baseURL: "http://localhost:5010/api"
})

export async function fetchCars(params) {
    const {data} = await $host.get('/cars')
    return data
}
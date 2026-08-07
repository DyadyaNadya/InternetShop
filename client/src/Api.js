import axios from "axios";

const $host = axios.create({
    baseURL: "http://localhost:5010/api"
})

export async function fetchCars(params) {
    const {data} = await $host.get('/cars')
    return data
}

export async function fetchCarsData(params){
    const {data} = await $host.get('/car_info')
    return data
}

export async function fetchCarId(id) {
    const {data} = await $host.get(`/cars/${id}`)
    return data
}

export async function fetchCenters(params) {
    const {data} = await $host.get('/centers')
    return data
}

export async function fetchFavorites(){
    const token = localStorage.getItem('accessToken')
    const {data} = await $host.get('/favorite', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    console.log(data)
    return data
}

$host.interceptors.response.use(
    response => response, 
    async error => {
        if (error.response?.status === 401){
            try{
                const refreshToken = localStorage.getItem("refreshToken")

                const {data} = await $host.post('/user/refresh',
                    {
                        refreshToken
                    }
                )

                localStorage.setItem("accessToken",
                    data.accessToken
                )
                
                error.config.headers.Authorization = `Bearer: ${data.accessToken}`
                return axios(error.config)

            } catch {   

                localStorage.clear()
                window.location.reload()

            }

        }
        return Promise.reject(error)
    }

)




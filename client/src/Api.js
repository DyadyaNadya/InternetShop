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

    return data
}

// Запросы изменения избранного используют тот же обработчик обновления токена.
export async function addFavorite(carId) {
    return $host.post('/favorite/add', {carId}, {headers: {Authorization: `Bearer ${localStorage.getItem('accessToken')}`}})
}
export async function removeFavorite(carId) {
    return $host.delete('/favorite/remove', {data: {carId}, headers: {Authorization: `Bearer ${localStorage.getItem('accessToken')}`}})
}

$host.interceptors.response.use(
    response => response, 
    async error => {
        const originalRequest = error.config
        if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes('/user/refresh')){

            originalRequest._retry = true
            try{
                const refreshToken = localStorage.getItem("refreshToken")

                const {data} = await axios.post('http://localhost:5010/api/user/refresh',
                    {
                        refreshToken
                    }
                )

                localStorage.setItem("accessToken",
                    data.accessToken
                )
                
                originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
                return $host(originalRequest)

            } catch (e) {   

                // Синхронизируем интерфейс с истёкшей сессией, не затрагивая другие данные сайта.
                ;['userId', 'login', 'accessToken', 'refreshToken'].forEach(key => localStorage.removeItem(key))
                window.dispatchEvent(new Event('auth-expired'))

            }

        }
        return Promise.reject(error)
    }

)




import bmwZ4 from './assets/catalog/bmw-z4.png'
import nissanR34 from './assets/catalog/nissan-r34.png'
import toyotaSupra from './assets/catalog/toyota-supra.png'
import bmwM5 from './assets/catalog/bmw-m5.png'

// Привязка к исходному файлу сохраняет пользовательское изображение, если его заменят в базе.
const generatedImages = {
    '51eeeda9-13c6-4474-8898-7f4e4df64c44.jpg': bmwZ4,
    '926698e5-7434-403c-b6f0-65b3622a2fde.jpg': nissanR34,
    '4cd145dd-c7f1-4a0d-9e98-3563cec8f39a.jpg': toyotaSupra,
    'b267fe5c-1a44-4d7f-b98c-8706a8ad9ce8.jpg': bmwM5,
}

export function getCarImage(car) {
    return generatedImages[car.image] || `http://localhost:5010/${car.image}`
}

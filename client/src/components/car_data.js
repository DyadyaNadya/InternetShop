import { data } from "react-router-dom";
import { fetchCars } from "../Api";
// import bmwz4 from '../styles/images/cars/bmwz4_2-Photoroom.png'
import bmwz4 from '../styles/images/cars/bmw_v3.png'
import skyline from '../styles/images/cars/nissan-Photoroom.png'
import toyota from '../styles/images/cars/toyota.png'
import bmw_m5 from '../styles/images/cars/bmw_f5.png'

const cars_data = [
    {
        "id": 1,
        "title": "BMW Z4",
        "description": "Культовый двухместный спортивный родстер с задним приводом, сочетающий динамику, мягкий складной верх и премиальный комфорт",
        V: "2.0 - 3.0 л",
        horsepower:"197 - 340 л.с",
        moment: "320 - 500 н.м",
        transmission: "8-ст. АКПП или 6-ст. МКПП",
        "max-speed": "Макс. скорость: 250-300 км/ч",
        acceleration: "0 - 100 км/ч: 6.6 - 4.5 с",
        cost: "5.6 - 7.4 млн.руб",
        tax: "9600 - 52000 руб",
        img: bmwz4
    },
    {
    id: 2,
    title: "Nissan Skyline GT-R 34",
    description: "Легендарный, притягивающий взгляды японский спорткар с культовым характером",
    V: "2.6 л",
    horsepower:"280 - 1000+ л.с",
    moment: "392 - 900+ н.м",
    transmission: "6-ст. МКПП",
    "max-speed": "Макс. скорость: 250-330 км/ч",
    acceleration: "0 - 100 км/ч: 4.9 - 3.2 с",
    cost: "12 - 35 млн.руб",
    tax: "42000 руб",
    img: skyline
},
{
    id: 3,
    title: "Toyota Supra MK4",
    description: "Икона JDM с мощным мотором и агрессивным стилем.",
    V: "3.0 л",
    horsepower:"220 - 330+ л.с",
    moment: "284 - 441 н.м",
    transmission: "6-ст. МКПП или 4-ст. АКПП",
    "max-speed": "Макс. скорость: 250-285 км/ч",
    acceleration: "0 - 100 км/ч: 5.1 - 4.6 с",
    cost: "8 - 25 млн.руб",
    tax: "33000 - 49500 руб",
    img: toyota
},
{
    id: 4,
    title: "BMW M5 F90",
    description: "Бизнес-седан с динамикой настоящего суперкара.",
    V: "4.4 л",
    horsepower:"600 - 635 л.с",
    moment: "750 н.м",
    transmission: "8-ст. АКПП",
    "max-speed": "Макс. скорость: 250-305 км/ч",
    acceleration: "0 - 100 км/ч: 3.4 - 3.0 с",
    cost: "10 - 18 млн.руб",
    tax: "90000 - 95250 руб",
    img: bmw_m5
},
{
    id: 5,
    title: "Audi RS7",
    description: "Идеальный баланс скорости, технологий и комфорта.",
    V: "4.0 л",
    horsepower:"600 л.с",
    moment: "800 н.м",
    transmission: "8-ст. АКПП",
    "max-speed": "Макс. скорость: 250-305 км/ч",
    acceleration: "0 - 100 км/ч: 3.6 с",
    cost: "12 - 17 млн.руб",
    tax: "90000 руб",
    img: bmwz4
},
{
    id: 6,
    title: "Ford Mustang GT",
    description: "Американская классика с атмосферой свободы.",
    V: "5.0 л",
    horsepower:"450 - 486 л.с",
    moment: "529 - 567 н.м",
    transmission: "10-ст. АКПП или 6-ст. МКПП",
    "max-speed": "Макс. скорость: 250 км/ч",
    acceleration: "0 - 100 км/ч: 4.5 - 4.0 с",
    cost: "6 - 11 млн.руб",
    tax: "67500 - 72900 руб",
    img: bmwz4
},
{
    id: 7,
    title: "Chevrolet Camaro SS",
    description: "Мускул-кар с дерзким дизайном и мощным V8.",
    V: "6.2 л",
    horsepower:"455 л.с",
    moment: "617 н.м",
    transmission: "10-ст. АКПП или 6-ст. МКПП",
    "max-speed": "Макс. скорость: 290 км/ч",
    acceleration: "0 - 100 км/ч: 4.0 с",
    cost: "5 - 9 млн.руб",
    tax: "68250 руб",
    img: bmwz4
},
{
    id: 8,
    title: "Porsche 911 Turbo S",
    description: "Немецкая инженерия в её самой быстрой форме.",
    V: "3.8 л",
    horsepower:"650 л.с",
    moment: "800 н.м",
    transmission: "8-ст. PDK",
    "max-speed": "Макс. скорость: 330 км/ч",
    acceleration: "0 - 100 км/ч: 2.7 с",
    cost: "20 - 30 млн.руб",
    tax: "97500 руб",
    img: bmwz4
},
{
    id: 9,
    title: "Lamborghini Huracán",
    description: "Экзотический суперкар для настоящих эмоций.",
    V: "5.2 л",
    horsepower:"610 - 640 л.с",
    moment: "560 - 600 н.м",
    transmission: "7-ст. робот",
    "max-speed": "Макс. скорость: 325 км/ч",
    acceleration: "0 - 100 км/ч: 2.9 с",
    cost: "25 - 40 млн.руб",
    tax: "91500 - 96000 руб",
    img: bmwz4
},
{
    id: 10,
    title: "Ferrari F8 Tributo",
    description: "Скорость, стиль и итальянская страсть в одном авто.",
    V: "3.9 л",
    horsepower:"720 л.с",
    moment: "770 н.м",
    transmission: "7-ст. робот",
    "max-speed": "Макс. скорость: 340 км/ч",
    acceleration: "0 - 100 км/ч: 2.9 с",
    cost: "30 - 45 млн.руб",
    tax: "108000 руб",
    img: bmwz4
},
{
    id: 11,
    title: "Tesla Model S Plaid",
    description: "Электрокар с ускорением уровня гиперкара.",
    V: "Электро",
    horsepower:"1020 л.с",
    moment: "1420 н.м",
    transmission: "1-ст. редуктор",
    "max-speed": "Макс. скорость: 322 км/ч",
    acceleration: "0 - 100 км/ч: 2.1 с",
    cost: "11 - 16 млн.руб",
    tax: "153000 руб",
    img: bmwz4
},
{
    id: 12,
    title: "Dodge Challenger Hellcat",
    description: "Безумная мощность и агрессивный американский стиль.",
    V: "6.2 л",
    horsepower:"717 - 807 л.с",
    moment: "881 - 959 н.м",
    transmission: "8-ст. АКПП",
    "max-speed": "Макс. скорость: 327 км/ч",
    acceleration: "0 - 100 км/ч: 3.7 - 3.4 с",
    cost: "9 - 18 млн.руб",
    tax: "107550 - 121050 руб",
    img: bmwz4
}


]

export {cars_data}
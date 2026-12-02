"""Подготовить локальную коллекцию Postman для демонстрационного каталога."""
import json
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = Path.home() / '.codex/generated_images/01a235b8-f4d3-7500-a265-4d2808ec5f45'
dest = root / 'catalog-seed' / 'images'
dest.mkdir(parents=True, exist_ok=True)

# Модель, исходное изображение, мощность, коробка, скорость и разгон.
cars = [
 ('Porsche 911 Carrera 992','8c750d43-1352-4833-ba49-a9ece0f7cc90','385 л.с.','8-ст. PDK','293 км/ч','около 4,2 с'),
 ('Nissan GT-R R35','75bf6ed4-d322-41b4-9e6e-a59f4b38e6ef','570 л.с.','6-ст. роботизированная','315 км/ч','около 2,8 с'),
 ('Ford Mustang GT S550','c300e9d5-48a3-4f59-a132-80887c4bb9d0','450 л.с.','6-ст. МКПП или 10-ст. АКПП','250 км/ч','около 4,5 с'),
 ('Toyota GR Supra A90','9f47dfd0-74f8-44ad-849b-17eed3b103a3','340 л.с.','8-ст. АКПП','250 км/ч','около 4,3 с'),
 ('Audi R8 V10','99ff7743-63bc-41bd-b189-b2bda9529f4f','570–620 л.с.','7-ст. S tronic','до 331 км/ч','около 3,2–3,5 с'),
 ('Mercedes-AMG GT','3edca6d5-3cc4-4a79-b64a-aa1f4b0a6aa4','476–585 л.с.','7-ст. роботизированная','до 318 км/ч','около 3,6–4,0 с'),
 ('Lexus LC 500','145617ac-1488-45ff-a7fe-43b0172bde30','477 л.с.','10-ст. АКПП','270 км/ч','около 4,7 с'),
 ('Chevrolet Corvette C8','ab952668-f1d7-4dbd-a8d0-633bb3d25acd','495 л.с.','8-ст. роботизированная','до 312 км/ч','около 3,0 с'),
 ('Mazda RX-7 FD','dad0bd8d-d32b-43e0-be7f-2339e2da664f','255–280 л.с.','5-ст. МКПП','около 250 км/ч','около 5,0 с'),
 ('Honda NSX NA1','73338e0c-9b0c-4dc3-a8ad-c48d08a81426','274–280 л.с.','5-ст. МКПП','около 270 км/ч','около 5,5 с'),
 ('Subaru Impreza WRX STI 2005','fbf69a08-c1dc-4c03-b487-7d796c36fe78','280–300 л.с.','6-ст. МКПП','около 250 км/ч','около 5,0 с'),
 ('Mitsubishi Lancer Evolution IX','8ba6de09-6fa3-4d13-89bf-a32484e7b0be','280 л.с.','6-ст. МКПП','около 250 км/ч','около 5,7 с'),
 ('Nissan 370Z','6a5578fa-71ba-416f-a7bb-ba4e74fdbbb0','328–344 л.с.','6-ст. МКПП или 7-ст. АКПП','250 км/ч','около 5,3 с'),
 ('BMW M4 G82','a0e10e41-2012-42b4-b0ec-471ea2eab4eb','480–510 л.с.','6-ст. МКПП или 8-ст. АКПП','до 290 км/ч','около 3,5–4,2 с'),
 ('Audi RS6 Avant C8','1dcb9fcb-4825-4170-ad5b-3a2c8af2eb11','600 л.с.','8-ст. АКПП','до 305 км/ч','около 3,6 с'),
 ('Porsche 718 Cayman GT4','9cc36b47-f99a-42f9-863f-d51668f8f3b4','420 л.с.','6-ст. МКПП или 7-ст. PDK','до 304 км/ч','около 3,9–4,4 с'),
 ('Lamborghini Huracan','b86542c8-6566-4f53-bc5c-57cea7e998af','610–640 л.с.','7-ст. роботизированная','более 320 км/ч','около 2,9–3,4 с'),
 ('Ferrari 488 GTB','884adfa6-d640-4640-8267-52b16def7c69','670 л.с.','7-ст. роботизированная','более 330 км/ч','около 3,0 с'),
 ('Jaguar F-Type R','d30e4e7b-4b2b-4c24-b413-25b72d46e5d0','550–575 л.с.','8-ст. АКПП','300 км/ч','около 3,7–4,1 с'),
 ('Mercedes-AMG C63 S W205','389e1630-58eb-4325-8000-f31e1bbbe364','510 л.с.','7-ст. или 9-ст. АКПП','до 290 км/ч','около 4,0 с'),
]
items = []
for index, (name, image_id, power, transmission, speed, acceleration) in enumerate(cars, 1):
    filename = f'{index:02}.png'
    shutil.copyfile(source / f'exec-{image_id}.png', dest / filename)
    specs = {'engine_power': power, 'transmission': transmission, 'max_speed': speed,
             'acceleration': f'0–100 км/ч: {acceleration}', 'price': 'Уточняется', 'tax': 'Уточняется'}
    fields = [
        {'key': 'name', 'value': name, 'type': 'text'},
        {'key': 'description', 'value': f'{name} — автомобиль со спортивным характером. Характеристики приведены ориентировочно и зависят от комплектации.', 'type': 'text'},
        {'key': 'specs', 'value': json.dumps(specs, ensure_ascii=False), 'type': 'text'},
        {'key': 'image', 'type': 'file', 'src': str(dest / filename)},
    ]
    items.append({'name': f'{index:02}. {name}', 'request': {'method': 'POST', 'header': [], 'body': {'mode': 'formdata', 'formdata': fields}, 'url': {'raw': 'http://localhost:5010/api/cars/create', 'protocol': 'http', 'host': ['localhost'], 'port': '5010', 'path': ['api','cars','create']}}})

collection = {'info': {'name': 'CAR heat — 20 автомобилей', 'schema': 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'}, 'item': items}
(root / 'catalog-seed' / 'cars.postman_collection.json').write_text(json.dumps(collection, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'Подготовлено {len(items)} запросов в {root / "catalog-seed"}')

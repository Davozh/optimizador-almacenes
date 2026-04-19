const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Endpoint para obtener los locales
app.get('/api/locales', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'public/data/locales.json'), 'utf8');
        const locales = JSON.parse(data);
        res.json(locales);
    } catch (error) {
        console.error('Error:', error.message);
        // Si no existe el archivo, devolver datos de ejemplo
        const datosEjemplo = generarDatosEjemplo();
        res.json(datosEjemplo);
    }
});

// Generar datos de ejemplo si no hay JSON
function generarDatosEjemplo() {
    const ejemplos = [
        {
          "id": 60000474,
          "nombre": "RESTAURANTE ASADOR DE ARANDA",
          "lat": 40.4112,
          "lng": -3.6895,
          "consumo": 5200,
          "direccion": "CALLE CUATRO AMIGOS 7",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 60000570,
          "nombre": "BAR EL TOLEDANO",
          "lat": 40.4165,
          "lng": -3.6951,
          "consumo": 1800,
          "direccion": "AVENIDA ASTURIAS 59",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 60000764,
          "nombre": "LA TOGA CAFETERIA CERVECERIA RESTAURANTE",
          "lat": 40.4118,
          "lng": -3.6912,
          "consumo": 3500,
          "direccion": "AVENIDA ASTURIAS 13",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 60001148,
          "nombre": "MESON EL MANCHEGO",
          "lat": 40.4118,
          "lng": -3.6912,
          "consumo": 4800,
          "direccion": "AVENIDA ASTURIAS 13",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 60001204,
          "nombre": "RESTAURANTE BURELA MARISQUERIA",
          "lat": 40.4102,
          "lng": -3.6910,
          "consumo": 5600,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 60001372,
          "nombre": "LE PETIT RESTAURANT",
          "lat": 40.4201,
          "lng": -3.6870,
          "consumo": 2200,
          "direccion": "PASEO CASTELLANA 251",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 60001400,
          "nombre": "HOTEL CABALLERO ERRANTE",
          "lat": 40.4131,
          "lng": -3.6935,
          "consumo": 800,
          "direccion": "CALLE PINOS ALTA 14",
          "tipo": "CAFETERIA"
        },
        {
          "id": 60001938,
          "nombre": "BAR CAFETERIA",
          "lat": 40.4150,
          "lng": -3.6905,
          "consumo": 750,
          "direccion": "CALLE MAGNOLIAS 50",
          "tipo": "CAFETERIA"
        },
        {
          "id": 60002054,
          "nombre": "BLE MASA Y CAFE",
          "lat": 40.4102,
          "lng": -3.6910,
          "consumo": 650,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "CAFETERIA"
        },
        {
          "id": 60002126,
          "nombre": "SR",
          "lat": 40.4181,
          "lng": -3.6880,
          "consumo": 700,
          "direccion": "PASEO CASTELLANA 221",
          "tipo": "CAFETERIA"
        },
        {
          "id": 60002766,
          "nombre": "BAR",
          "lat": 40.4145,
          "lng": -3.6925,
          "consumo": 1600,
          "direccion": "CALLE SAN BENITO 27",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 60002355,
          "nombre": "MC DONALDS",
          "lat": 40.4130,
          "lng": -3.6885,
          "consumo": 8500,
          "direccion": "PASEO CASTELLANA 191",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 60002933,
          "nombre": "TABERNA ANDALUZA",
          "lat": 40.4100,
          "lng": -3.6908,
          "consumo": 3200,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 60003035,
          "nombre": "CHURRERIA MARQUEZ",
          "lat": 40.4168,
          "lng": -3.6915,
          "consumo": 1100,
          "direccion": "CALLE MARTIRES DE LA VENTILLA 47",
          "tipo": "CAFETERIA"
        },
        {
          "id": 60002657,
          "nombre": "CAFETERÍA EL BARRIO",
          "lat": 40.4162,
          "lng": -3.6960,
          "consumo": 680,
          "direccion": "AVENIDA ASTURIAS 56",
          "tipo": "CAFETERIA"
        },
        {
          "id": 60003084,
          "nombre": "BAR RESTAURANTE TITA-TITO",
          "lat": 40.4152,
          "lng": -3.6958,
          "consumo": 3400,
          "direccion": "PLAZA DONOSO 4",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270107602,
          "nombre": "GAGO III",
          "lat": 40.4100,
          "lng": -3.6910,
          "consumo": 720,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "CAFETERIA"
        },
        {
          "id": 270108154,
          "nombre": "S/R",
          "lat": 40.4202,
          "lng": -3.6868,
          "consumo": 4500,
          "direccion": "PASEO CASTELLANA 251",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 270108363,
          "nombre": "BAR SIMAL",
          "lat": 40.4170,
          "lng": -3.6930,
          "consumo": 1700,
          "direccion": "CALLE GERANIOS 25",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270107848,
          "nombre": "RESTAURANTE SOTERO",
          "lat": 40.4130,
          "lng": -3.6940,
          "consumo": 4900,
          "direccion": "CALLE MANUEL MARCHAMALO 12",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 270108001,
          "nombre": "CAFETERIA SOLAIRE",
          "lat": 40.4135,
          "lng": -3.6880,
          "consumo": 3800,
          "direccion": "PASEO CASTELLANA 199",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270108048,
          "nombre": "PUERTA DE GREDOS",
          "lat": 40.4185,
          "lng": -3.6875,
          "consumo": 3600,
          "direccion": "PASEO CASTELLANA 221",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270108156,
          "nombre": "LA FUENTONA",
          "lat": 40.4205,
          "lng": -3.6865,
          "consumo": 3700,
          "direccion": "PASEO CASTELLANA 253",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270108376,
          "nombre": "CAFETERIA JG 73",
          "lat": 40.4165,
          "lng": -3.6912,
          "consumo": 690,
          "direccion": "CALLE MARTIRES DE LA VENTILLA 73",
          "tipo": "CAFETERIA"
        },
        {
          "id": 270197240,
          "nombre": "BAR JULIO",
          "lat": 40.4135,
          "lng": -3.6945,
          "consumo": 1650,
          "direccion": "CALLE GONZALEZ SOLA 1",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270210018,
          "nombre": "ASADOR EL MOLINO",
          "lat": 40.4100,
          "lng": -3.6910,
          "consumo": 5400,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 270239523,
          "nombre": "HOKU PERU",
          "lat": 40.4098,
          "lng": -3.6902,
          "consumo": 3300,
          "direccion": "CALLE BRAVO MURILLO 371",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270273711,
          "nombre": "LA MONTAÑESA",
          "lat": 40.4148,
          "lng": -3.6965,
          "consumo": 1750,
          "direccion": "CALLE ROSARIO ROMERO 12",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270282274,
          "nombre": "BAR RESTAURANTE",
          "lat": 40.4125,
          "lng": -3.6920,
          "consumo": 3100,
          "direccion": "CALLE SIMANCAS 21",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270304683,
          "nombre": "BAR LA SIRENA",
          "lat": 40.4155,
          "lng": -3.6918,
          "consumo": 1680,
          "direccion": "CALLE CAÑAVERAL 75",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270322823,
          "nombre": "CAFE LATE",
          "lat": 40.4095,
          "lng": -3.6915,
          "consumo": 1550,
          "direccion": "CALLE BRAVO MURILLO 359",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270352955,
          "nombre": "POPEYES LOUISIANA KITCHEN",
          "lat": 40.4099,
          "lng": -3.6898,
          "consumo": 6200,
          "direccion": "CALLE BRAVO MURILLO 377",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 270414066,
          "nombre": "S/R",
          "lat": 40.4132,
          "lng": -3.6882,
          "consumo": 710,
          "direccion": "PASEO CASTELLANA 193",
          "tipo": "CAFETERIA"
        },
        {
          "id": 270447096,
          "nombre": "BAR SANTOS",
          "lat": 40.4160,
          "lng": -3.6910,
          "consumo": 1720,
          "direccion": "CALLE CAÑAVERAL 89",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270475156,
          "nombre": "S/R",
          "lat": 40.4099,
          "lng": -3.6900,
          "consumo": 695,
          "direccion": "CALLE BRAVO MURILLO 375",
          "tipo": "CAFETERIA"
        },
        {
          "id": 270498099,
          "nombre": "RODILLA",
          "lat": 40.4133,
          "lng": -3.6885,
          "consumo": 5100,
          "direccion": "PASEO CASTELLANA 193",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 270525055,
          "nombre": "LA TAURINA",
          "lat": 40.4180,
          "lng": -3.6900,
          "consumo": 1850,
          "direccion": "CALLE MATILDE LANDA 11",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270525069,
          "nombre": "KURDISTAN DONER KEBAP",
          "lat": 40.4168,
          "lng": -3.6913,
          "consumo": 2900,
          "direccion": "CALLE MARTIRES DE LA VENTILLA 47",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 270528773,
          "nombre": "FOOD HOUSE",
          "lat": 40.4200,
          "lng": -3.6870,
          "consumo": 1950,
          "direccion": "PASEO CASTELLANA 249",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270531369,
          "nombre": "DOMINO´S PIZZA",
          "lat": 40.4138,
          "lng": -3.6895,
          "consumo": 5800,
          "direccion": "CALLE ANTONIO GONZALEZ ECHARTE 1",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 270545073,
          "nombre": "LISANTI",
          "lat": 40.4105,
          "lng": -3.6912,
          "consumo": 1900,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 270576699,
          "nombre": "RESTAURANTE",
          "lat": 40.4188,
          "lng": -3.6870,
          "consumo": 4700,
          "direccion": "PASEO CASTELLANA 241",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 280031281,
          "nombre": "PICONES DE MARIA",
          "lat": 40.4100,
          "lng": -3.6915,
          "consumo": 5000,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 280031290,
          "nombre": "LA TAVOLA - ITALIAN BAR",
          "lat": 40.4115,
          "lng": -3.6900,
          "consumo": 1200,
          "direccion": "CALLE CUATRO AMIGOS 5",
          "tipo": "CAFETERIA"
        },
        {
          "id": 280031307,
          "nombre": "BAR",
          "lat": 40.4200,
          "lng": -3.6870,
          "consumo": 1580,
          "direccion": "PASEO CASTELLANA 249",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031374,
          "nombre": "S/R",
          "lat": 40.4178,
          "lng": -3.6908,
          "consumo": 3050,
          "direccion": "CALLE MAGNOLIAS 95",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 280031053,
          "nombre": "BAR SAN SALVADOR",
          "lat": 40.4140,
          "lng": -3.6942,
          "consumo": 1620,
          "direccion": "CALLE PINOS ALTA 28",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031405,
          "nombre": "BAR EL APAÑAO",
          "lat": 40.4155,
          "lng": -3.6918,
          "consumo": 1660,
          "direccion": "CALLE CAÑAVERAL 75",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031085,
          "nombre": "BAR ISAAC",
          "lat": 40.4168,
          "lng": -3.6890,
          "consumo": 1700,
          "direccion": "CALLE VINCA 11",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031447,
          "nombre": "RESTAURANTE COMUNIONES Y BAUTIZOS MARY SALVI",
          "lat": 40.4145,
          "lng": -3.6950,
          "consumo": 1850,
          "direccion": "CALLE PINOS ALTA 42",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031450,
          "nombre": "CERVECERÍA ZAS",
          "lat": 40.4150,
          "lng": -3.6960,
          "consumo": 2800,
          "direccion": "CALLE PINOS ALTA 58",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 280031279,
          "nombre": "BANI",
          "lat": 40.4102,
          "lng": -3.6913,
          "consumo": 3250,
          "direccion": "CALLE CONDE DE SERRALLO 1",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 280031318,
          "nombre": "CARLOS FELIPE RODRIGUEZ CABEZUELA",
          "lat": 40.4180,
          "lng": -3.6895,
          "consumo": 1730,
          "direccion": "CALLE CEDROS 89",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031353,
          "nombre": "CAFETERIA LA VENTILLA",
          "lat": 40.4160,
          "lng": -3.6905,
          "consumo": 820,
          "direccion": "CALLE MAGNOLIAS 73",
          "tipo": "CAFETERIA"
        },
        {
          "id": 280031370,
          "nombre": "CABO PALOS",
          "lat": 40.4175,
          "lng": -3.6902,
          "consumo": 3450,
          "direccion": "CALLE MAGNOLIAS 98",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 280031396,
          "nombre": "LAKEDADA",
          "lat": 40.4185,
          "lng": -3.6900,
          "consumo": 1780,
          "direccion": "CALLE MATILDE LANDA 28",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031410,
          "nombre": "LA DEPORTIVA",
          "lat": 40.4165,
          "lng": -3.6915,
          "consumo": 1690,
          "direccion": "CALLE GENERAL PINTOS 25",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 280031436,
          "nombre": "BAR MARISQUERIA REYES",
          "lat": 40.4148,
          "lng": -3.6925,
          "consumo": 3550,
          "direccion": "CALLE EMILIA 32",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 280032628,
          "nombre": "CERVECERIA D ALEX",
          "lat": 40.4132,
          "lng": -3.6888,
          "consumo": 730,
          "direccion": "PLAZA CASTILLA 3",
          "tipo": "CAFETERIA"
        },
        {
          "id": 280032304,
          "nombre": "RESTAURANTE CASA JOSE LUIS",
          "lat": 40.4155,
          "lng": -3.6962,
          "consumo": 4600,
          "direccion": "CALLE BARACALDO 46",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 280032470,
          "nombre": "S/R",
          "lat": 40.4133,
          "lng": -3.6883,
          "consumo": 685,
          "direccion": "PASEO CASTELLANA 193",
          "tipo": "CAFETERIA"
        },
        {
          "id": 280032629,
          "nombre": "AMBAR",
          "lat": 40.4132,
          "lng": -3.6887,
          "consumo": 890,
          "direccion": "PLAZA CASTILLA 3",
          "tipo": "CAFETERIA"
        },
        {
          "id": 280032630,
          "nombre": "BAR CAFETERIA MOZAR",
          "lat": 40.4131,
          "lng": -3.6886,
          "consumo": 760,
          "direccion": "PLAZA CASTILLA 3",
          "tipo": "CAFETERIA"
        },
        {
          "id": 285009153,
          "nombre": "CERVECERIA 100 MONTADITOS",
          "lat": 40.4099,
          "lng": -3.6898,
          "consumo": 3950,
          "direccion": "CALLE BRAVO MURILLO 377",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 285009315,
          "nombre": "CAFETERIA",
          "lat": 40.4208,
          "lng": -3.6860,
          "consumo": 640,
          "direccion": "CALLE MAGNOLIAS 120",
          "tipo": "CAFETERIA"
        },
        {
          "id": 285009316,
          "nombre": "BUENOS AIRES GOURMET",
          "lat": 40.4207,
          "lng": -3.6862,
          "consumo": 5300,
          "direccion": "CALLE MAGNOLIAS 120",
          "tipo": "RESTAURANTE"
        },
        {
          "id": 285009210,
          "nombre": "VIMAR",
          "lat": 40.4142,
          "lng": -3.6940,
          "consumo": 1630,
          "direccion": "CALLE PINOS ALTA 30",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 285009389,
          "nombre": "LA TAURINA",
          "lat": 40.4180,
          "lng": -3.6900,
          "consumo": 1820,
          "direccion": "CALLE MATILDE LANDA 11",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 285009641,
          "nombre": "BAR-RESTAURANTE",
          "lat": 40.4160,
          "lng": -3.6970,
          "consumo": 3100,
          "direccion": "CALLE ALVAREZ 11",
          "tipo": "BAR RESTAURANTE"
        },
        {
          "id": 285011300,
          "nombre": "BAR-ALIMENTACION",
          "lat": 40.4145,
          "lng": -3.6938,
          "consumo": 1450,
          "direccion": "CALLE COSTA VERDE 5",
          "tipo": "BAR CON COCINA"
        },
        {
          "id": 300009033,
          "nombre": "RAMIRO",
          "lat": 40.4099,
          "lng": -3.6898,
          "consumo": 780,
          "direccion": "CALLE BRAVO MURILLO 377",
          "tipo": "CAFETERIA"
        }
      ];
    return ejemplos;
}

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 Abre tu navegador en http://localhost:${PORT}`);
});
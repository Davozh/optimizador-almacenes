//


// Variables globales
let map;
let locales = [];
let almacenesLayer;
let localesLayer;
let heatLayer;
let flechasLayer = null;

// Inicializar mapa
function initMap() {
    map = L.map('map').setView([40.416775, -3.703790], 13);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    // Insertar botón para generar flechas
    agregarBotonFlechas();
}

function agregarBotonFlechas() {
    // Si ya existe, no repetir
    if (document.getElementById('generarFlechasBtn')) return;
    const btn = document.createElement('button');
    btn.innerText = '🔀 Generar flechas a cada almacén';
    btn.id = 'generarFlechasBtn';
    btn.style.margin = '8px';
    btn.className = 'leaflet-bar';
    btn.onclick = dibujarFlechasALosAlmacenes;
    const controls = document.getElementById('map-controls') || document.body;
    // Por defecto, busca un contenedor adecuado, si no existe lo pone en el body
    controls.appendChild(btn);
}

// Cargar datos
async function cargarDatos() {
    try {
        // CAMBIO: Consumir /data/locales.json en vez de /api/locales.
        const response = await fetch('/data/locales.json');
        locales = await response.json();
        console.log(`✅ Cargados ${locales.length} locales`);
        
        dibujarLocales();
        dibujarMapaCalor();
        calcularEstadisticasGenerales();
        
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('statsContent').innerHTML = 
            '<p style="color: red;">❌ Error al cargar datos</p>';
    }
}

// Dibujar locales
function dibujarLocales() {
    if (localesLayer) map.removeLayer(localesLayer);

    localesLayer = L.layerGroup().addTo(map);
    const maxConsumo = Math.max(...locales.map(l => l.consumo));
    const minRadio = 5;
    const maxRadio = 20;

    locales.forEach(local => {
        const radio = minRadio + (local.consumo / maxConsumo) * (maxRadio - minRadio);

        const marker = L.circleMarker([local.lat, local.lng], {
            radius: radio,
            color: '#e67e22',
            weight: 2,
            fillColor: '#f39c12',
            fillOpacity: 0.6
        });

        marker.bindPopup(`
            <div class="local-popup">
                <strong>${local.nombre}</strong><br>
                📍 ${local.direccion || 'Sin dirección'}<br>
                🍽️ Consumo: ${local.consumo.toLocaleString()} kg/mes<br>
                🏷️ Tipo: ${local.tipo || 'No especificado'}
            </div>
        `);

        marker.addTo(localesLayer);
        local._marker = marker;
    });

    const bounds = L.latLngBounds(locales.map(l => [l.lat, l.lng]));
    map.fitBounds(bounds);
}

// Dibujar mapa de calor basado en el consumo (heatmap)
function dibujarMapaCalor() {
    // Elimina el heatLayer previo si existe
    if (heatLayer && heatLayer.remove) {
        map.removeLayer(heatLayer);
    }

    // Si hay pocos datos o no existe Leaflet.heat, omitir (no error)
    if (!window.L || !L.heatLayer || !locales.length) return;

    // Mapa de calor: cada punto es [lat, lng, consumo relativo]
    const maxConsumo = Math.max(...locales.map(l => l.consumo));
    const heatPoints = locales.map(l => [l.lat, l.lng, l.consumo / maxConsumo]);

    heatLayer = L.heatLayer(heatPoints, {
        radius: 35,
        blur: 20,
        maxZoom: 18,
        gradient: {0.1: 'blue', 0.4: 'lime', 0.7: 'orange', 1.0: 'red'}
    }).addTo(map);
}

// Haversine: Distancia entre dos puntos geográficos (km)
function haversineDistance(p1, p2) {
    const R = 6371;
    const dLat = (p2.lat - p1.lat) * Math.PI / 180;
    const dLon = (p2.lng - p1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(p1.lat * Math.PI/180) * Math.cos(p2.lat * Math.PI/180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

// K-means clustering geográfico adaptado al consumo para calcular almacenes óptimos
function kMeansClustering(k) {
    // Inicialización: seleccionar k locales aleatorios como centroides iniciales
    if (locales.length === 0) return [];
    k = Math.min(k, locales.length);

    // Elegir centroides iniciales aleatoriamente
    let centroids = [];
    const taken = new Set();
    while (centroids.length < k) {
        let idx = Math.floor(Math.random() * locales.length);
        if (!taken.has(idx)) {
            centroids.push({lat: locales[idx].lat, lng: locales[idx].lng});
            taken.add(idx);
        }
    }

    let assignments = new Array(locales.length).fill(-1);
    let changed = true;
    let iterations = 0;
    const maxIterations = 30;

    // Adaptar: ponderar distancias por consumo dentro de los clusters
    while (changed && iterations < maxIterations) {
        changed = false;
        iterations++;

        // 1. Asignar cada local al centroide más cercano
        for (let i = 0; i < locales.length; i++) {
            let minDist = Infinity;
            let bestCentroid = -1;
            for (let c = 0; c < centroids.length; c++) {
                const dist = haversineDistance(locales[i], centroids[c]);
                if (dist < minDist) {
                    minDist = dist;
                    bestCentroid = c;
                }
            }
            if (assignments[i] !== bestCentroid) {
                assignments[i] = bestCentroid;
                changed = true;
            }
        }

        // 2. Recalcular centroides como el "centro de masa" ponderado por consumo dentro de cada cluster
        let newCentroids = [];
        for (let c = 0; c < centroids.length; c++) {
            let miembros = [];
            let consumoTotal = 0;
            let latSum = 0;
            let lngSum = 0;
            for (let i = 0; i < locales.length; i++) {
                if (assignments[i] === c) {
                    miembros.push(locales[i]);
                    latSum += locales[i].lat * locales[i].consumo;
                    lngSum += locales[i].lng * locales[i].consumo;
                    consumoTotal += locales[i].consumo;
                }
            }
            if (miembros.length > 0 && consumoTotal > 0) {
                newCentroids[c] = {
                    lat: latSum / consumoTotal,
                    lng: lngSum / consumoTotal
                }
            } else if (miembros.length > 0) {
                // En caso raro de cero consumo, usar promedio simple
                let avgLat = miembros.reduce((a, l) => a + l.lat, 0) / miembros.length;
                let avgLng = miembros.reduce((a, l) => a + l.lng, 0) / miembros.length;
                newCentroids[c] = { lat: avgLat, lng: avgLng };
            } else {
                // Si no tiene miembros el cluster, recolocar aleatoriamente
                let idx = Math.floor(Math.random() * locales.length);
                newCentroids[c] = { lat: locales[idx].lat, lng: locales[idx].lng };
            }
        }
        centroids = newCentroids;
    }

    // Para cada cluster. Ya no calculamos el score ponderado.
    let clusters = [];
    for (let c = 0; c < centroids.length; c++) {
        let miembros = [];
        for (let i = 0; i < locales.length; i++) {
            if (assignments[i] === c) {
                miembros.push(locales[i]);
            }
        }
        clusters.push({
            lat: centroids[c].lat,
            lng: centroids[c].lng,
            miembros: miembros
            // Eliminado el score ponderado
        });
    }
    return clusters;
}

// Calcula los datos de cobertura reales para cada almacén: locales y consumo bajo su cobertura
function calcularCoberturaAlmacenes(almacenes, radioKm = 2.2) {
    // Para cada local, se asigna el almacén más cercano, luego se cuenta por almacén.
    const distribucion = almacenes.map(() => ({
        atendidos: 0,
        consumo: 0
    }));
    locales.forEach(local => {
        let minDist = Infinity;
        let almacenIdx = -1;
        almacenes.forEach((a, idx) => {
            const dist = haversineDistance(local, a);
            if (dist < minDist) {
                minDist = dist;
                almacenIdx = idx;
            }
        });
        if (minDist <= radioKm && almacenIdx >= 0) {
            distribucion[almacenIdx].atendidos += 1;
            distribucion[almacenIdx].consumo += local.consumo;
        }
    });
    // Agrega total de locales y consumo por almacén
    return distribucion;
}

// Calcular y mostrar almacenes óptimos por clusters
function calcularAlmacenes() {
    const num = parseInt(document.getElementById('numAlmacenes').value);

    if (isNaN(num) || num < 1) {
        alert('Número válido por favor');
        return;
    }

    // Calcular agrupamiento K-means
    let clusters = kMeansClustering(num);

    if (almacenesLayer) map.removeLayer(almacenesLayer);
    almacenesLayer = L.layerGroup().addTo(map);

    // Ordenar por el consumo total del cluster para marcar el "principal"
    clusters.forEach(c => {
        c.totalConsumo = c.miembros.reduce((sum, l) => sum + l.consumo, 0);
    });
    // El almacén principal es el del cluster de mayor consumo total
    clusters.sort((a, b) => b.totalConsumo - a.totalConsumo);

    // Calcular cobertura real de locales y consumo para cada almacén:
    const coberturas = calcularCoberturaAlmacenes(clusters, 2.2);
    const totalLocales = locales.length;
    const totalConsumo = locales.reduce((sum, l) => sum + l.consumo, 0);

    clusters.forEach((a, idx) => {
        const isMain = idx === 0; // El de mayor consumo es el "principal"
        const icon = L.divIcon({
            html: `<div style="background: ${isMain ? '#c0392b' : '#e74c3c'}; width: ${isMain ? '40px' : '30px'}; height: ${isMain ? '40px' : '30px'}; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; box-shadow: 0 2px 7px rgba(0,0,0,0.2);">${isMain ? '🏢' : idx+1}</div>`,
            iconSize: isMain ? [40, 40] : [30, 30],
            className: isMain ? 'almacen-icon-grande' : 'almacen-icon'
        });

        L.marker([a.lat, a.lng], { icon }).addTo(almacenesLayer)
            .bindPopup(`<b>Almacén ${isMain ? 'Principal' : (idx+1)}</b><br>
                📦 Atiende (radio 2.2km): ${coberturas[idx].atendidos} locales
                <br>🍽️ Consumo en cobertura: ${Math.round(coberturas[idx].consumo).toLocaleString()} kg/mes
                <br>🔗 Proporción de locales: ${((coberturas[idx].atendidos / totalLocales) * 100).toFixed(1)}%
                <br>🔗 Proporción de consumo: ${((coberturas[idx].consumo / totalConsumo) * 100).toFixed(1)}%
                <br>🍽️ Consumo total cluster: ${Math.round(a.totalConsumo).toLocaleString()} kg/mes`);
        a._marker = true; // Referencia lógica por si hace falta para flechas
    });

    // Guardar los almacenes para uso posterior (flechas)
    window._almacenesActuales = clusters;

    calcularEstadisticas(clusters, coberturas);
}

// Calcular estadísticas generales
function calcularEstadisticasGenerales() {
    const totalConsumo = locales.reduce((sum, l) => sum + l.consumo, 0);
    const consumoPromedio = totalConsumo / locales.length;
    const tipos = [...new Set(locales.map(l => l.tipo).filter(t => t))];

    document.getElementById('statsContent').innerHTML = `
        <p><strong>📊 Estadísticas generales</strong></p>
        <p>🏪 Total locales: ${locales.length}</p>
        <p>🍽️ Consumo total: ${totalConsumo.toLocaleString()} kg/mes</p>
        <p>📈 Consumo promedio: ${Math.round(consumoPromedio).toLocaleString()} kg/mes</p>
        <p>🏷️ Tipos de negocio: ${tipos.length}</p>
        <p>🔥 <em>Los almacenes se ubican donde hay clústeres de mayor demanda.</em></p>
        <p>💡 Usa el botón para calcular almacenes óptimos</p>
    `;
}

function calcularEstadisticas(almacenes, coberturas = null) {
    let sumaDistancias = 0;
    let maxDist = 0;

    locales.forEach(local => {
        let minDist = Math.min(...almacenes.map(a => haversineDistance(local, a)));
        sumaDistancias += minDist;
        if (minDist > maxDist) maxDist = minDist;
    });

    const distanciaMedia = sumaDistancias / locales.length;
    const totalLocales = locales.length;
    const totalConsumo = locales.reduce((sum, l) => sum + l.consumo, 0);

    // Si se pasó la nueva cobertura, usarla para mostrar proporciones reales
    let coberturaHtml = "";
    if (coberturas) {
        coberturaHtml = coberturas.map((cob, i) => {
            return `<p>${i === 0 ? "🏢 Principal" : (i+1) + "."} ${cob.atendidos} locales | ${Math.round(cob.consumo).toLocaleString()} kg | Cobertura locales: ${(cob.atendidos/totalLocales*100).toFixed(1)}% | Cobertura consumo: ${(cob.consumo/totalConsumo*100).toFixed(1)}%</p>`;
        }).join('');
    } else {
        // Fallback legacy mode por si acaso
        coberturaHtml = almacenes.map((a, i) => {
            const stats = cantidadLocalesCerca(a, 2.2);
            const ratio = stats.atendidos / totalLocales;
            return `<p>${i === 0 ? "🏢 Principal" : (i+1) + "."} ${stats.atendidos} locales | ${Math.round(stats.consumo).toLocaleString()} kg | Cobertura: ${(ratio*100).toFixed(1)}%</p>`;
        }).join('');
    }

    document.getElementById('statsContent').innerHTML = `
        <p><strong>📊 Con ${almacenes.length} almacenes:</strong></p>
        <p>📦 Almacenes calculados: ${almacenes.length}</p>
        <p>📏 Distancia media: ${distanciaMedia.toFixed(2)} km</p>
        <p>🔝 Mayor distancia hasta almacén más cercano: ${maxDist.toFixed(2)} km</p>
        <hr>
        <p><strong>Cobertura por almacén (radio 2.2km):</strong></p>
        ${coberturaHtml}
    `;
}

// Dibuja flechas desde cada local al almacén más cercano
function dibujarFlechasALosAlmacenes() {
    // Borra flechas anteriores
    if (flechasLayer) {
        map.removeLayer(flechasLayer);
        flechasLayer = null;
    }
    if (!window._almacenesActuales || window._almacenesActuales.length === 0) {
        alert('Debes calcular los almacenes primero.');
        return;
    }
    flechasLayer = L.layerGroup().addTo(map);

    locales.forEach(local => {
        // Busca el almacén más cercano
        let minDist = Infinity;
        let almMasCercano = null;
        window._almacenesActuales.forEach(alm => {
            const dist = haversineDistance(local, alm);
            if (dist < minDist) {
                minDist = dist;
                almMasCercano = alm;
            }
        });
        if (almMasCercano) {
            // Dibuja la "flecha": una polyline con marcador final
            const from = [local.lat, local.lng];
            const to = [almMasCercano.lat, almMasCercano.lng];
            // Línea
            const line = L.polyline([from, to], {
                color: '#2980b9',
                weight: 2,
                opacity: 0.6,
                dashArray: '4,2',
            }).addTo(flechasLayer);
            // "Punta de flecha" usando marker tipo triángulo SVG
            const arrowHead = L.marker(to, {
                icon: L.divIcon({
                    className: 'arrow-head',
                    iconSize: [18, 18],
                    html: `<svg width="18" height="18" viewBox="0 0 18 18"><polygon points="0,0 18,9 0,18" fill="#2980b9"/></svg>`
                })
            }).addTo(flechasLayer);
        }
    });
}

// Eventos
document.getElementById('calcularBtn').addEventListener('click', calcularAlmacenes);

// Iniciar
// Carga heatLayer plugin si existe y después los datos
if (typeof L !== "undefined" && !L.heatLayer) {
    // Plugin Leaflet.heat debe cargarse antes de continuar
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet.heat/dist/leaflet-heat.js';
    script.onload = () => {
        initMap();
        cargarDatos();
    };
    document.head.appendChild(script);
} else {
    initMap();
    cargarDatos();
}
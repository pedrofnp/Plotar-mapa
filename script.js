// ===============================
// MAPA BÁSICO
// ===============================

const map = L.map("map", {
  center: [-15.5, -54],
  zoom: 5,
  zoomControl: false,
  minZoom: 4,
  maxBounds: [
    [-34, -75], // canto inferior esquerdo
    [6, -28]    // canto superior direito
  ],
  maxBoundsViscosity: 0.7
});

// Fundo clarinho
L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
  { maxZoom: 19 }
).addTo(map);

// ===============================
// CORES POR RM
// ===============================

const RM_COLORS = {
  "RM Rio de Janeiro":    "#1A4B8F",
  "RM Recife":            "#F97316",
  "RM Curitiba":          "#16A34A",
  "RM Belo Horizonte":    "#9333EA",
  "RM Baixada Santista":  "#E11D48"
};

// ===============================
// MUNICÍPIOS POR RM (pra legenda)
// ===============================

const RM_MUNICIPIOS = {
  "RM Rio de Janeiro": [
    "Rio de Janeiro","São Gonçalo","Duque de Caxias","Nova Iguaçu",
    "Belford Roxo","Niterói","São João de Meriti","Petrópolis",
    "Magé","Itaboraí","Maricá","Mesquita","Nilópolis","Queimados",
    "Itaguaí","Japeri","Seropédica"
  ],
  "RM Recife": [
    "Recife","Jaboatão dos Guararapes","Paulista","Olinda",
    "Cabo de Santo Agostinho","Camaragibe","Igarassu",
    "São Lourenço da Mata","Ipojuca","Abreu e Lima"
  ],
  "RM Curitiba": [
    "Curitiba","São José dos Pinhais","Colombo",
    "Fazenda Rio Grande","Araucária","Campo Largo",
    "Pinhais","Piraquara","Almirante Tamandaré"
  ],
  "RM Belo Horizonte": [
    "Belo Horizonte","Contagem","Betim","Ribeirão das Neves",
    "Santa Luzia","Ibirité","Vespasiano","Sabará",
    "Nova Lima","Esmeraldas"
  ],
  "RM Baixada Santista": [
    "Santos","Praia Grande","São Vicente",
    "Guarujá","Itanhaém","Cubatão"
  ]
};

// ===============================
// MARCADORES (bolinhas coloridas)
// ===============================

let allGroup = L.featureGroup();

fetch("municipios.geojson")
  .then(r => r.json())
  .then(data => {
    L.geoJSON(data, {
      pointToLayer: (feature, latlng) => {
        const cor = RM_COLORS[feature.properties.rm];

        const marker = L.circleMarker(latlng, {
          radius: 6,
          color: "#ffffff",
          weight: 2,
          fillColor: cor,
          fillOpacity: 0.9
        });

        allGroup.addLayer(marker);
        return marker;
      }
    }).addTo(map);

    // Enquadra bem o Brasil + pontos
    const bounds = allGroup.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds.pad(0.6)); 
    }
  });

// ===============================
// LEGENDAS DAS RMs (cards)
// ===============================

function criaLegenda(rm) {
  const cor = RM_COLORS[rm];
  const itens = RM_MUNICIPIOS[rm]
    .map(m => `<li>${m}</li>`)
    .join("");

  return `
    <div class="rm-legend" style="border: 2px solid ${cor}">
      <div class="rm-legend-header">
        <span class="rm-swatch" style="background:${cor}"></span>
        <span class="rm-title">${rm}</span>
      </div>
      <ul class="rm-list">
        ${itens}
      </ul>
    </div>
  `;
}

// Topo esquerdo: RM Recife
document.getElementById("map").insertAdjacentHTML(
  "beforeend",
  `<div class="rm-top-right">${criaLegenda("RM Recife")}</div>`
);

// Topo centro: RM Baixada Santista
document.getElementById("map").insertAdjacentHTML(
  "beforeend",
  `<div class="rm-top-center">${criaLegenda("RM Baixada Santista")}</div>`
);

// Topo direito: RM Rio de Janeiro
document.getElementById("map").insertAdjacentHTML(
  "beforeend",
  `<div class="rm-top-left">${criaLegenda("RM Rio de Janeiro")}</div>`
);

// Baixo esquerdo: RM Belo Horizonte
document.getElementById("map").insertAdjacentHTML(
  "beforeend",
  `<div class="rm-bottom-left">${criaLegenda("RM Belo Horizonte")}</div>`
);

// Baixo direito: RM Curitiba
document.getElementById("map").insertAdjacentHTML(
  "beforeend",
  `<div class="rm-bottom-right">${criaLegenda("RM Curitiba")}</div>`
);

function initMapa() {
  const map = L.map('map').setView([31.0, -99.0], 6);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18,
  }).addTo(map);

  const pontos = [
    {
      nome: "The Alamo",
      cidade: "San Antonio",
      lat: 29.425967,
      lng: -98.486142,
      imagem: "imagens/alamo.jpg",
      curiosidade: "O lema 'Remember the Alamo!' simboliza a resistência texana contra o México."
    },
    {
      nome: "Fort Worth Stockyards",
      cidade: "Fort Worth",
      lat: 32.781856,
      lng: -97.332839,
      imagem: "imagens/stockyards.jpg",
      curiosidade: "Área histórica com rodeios, vaqueiros e arquitetura do Velho Oeste."
    },
    {
      nome: "Texas Ranger Hall of Fame",
      cidade: "Waco",
      lat: 31.549333,
      lng: -97.146669,
      imagem: "imagens/texas-ranger.jpg",
      curiosidade: "Museu dedicado aos famosos Texas Rangers, força policial histórica."
    },
    {
      nome: "Judge Roy Bean Visitor Center",
      cidade: "Langtry",
      lat: 29.788494,
      lng: -100.897764,
      imagem: "imagens/roy-bean.jpg",
      curiosidade: "Tribunal do juiz mais excêntrico do Velho Oeste, conhecido como 'Juiz de Pecos'."
    },
    {
      nome: "Dodge City Museum",
      cidade: "Dodge City",
      lat: 37.752783,
      lng: -100.017091,
      imagem: "imagens/dodge-city.jpg",
      curiosidade: "Importante cidade fronteiriça que inspirou muitas histórias do Velho Oeste."
    }
  ];

  pontos.forEach(p => {
    const popupContent = `
      <strong>${p.nome}</strong><br/>
      <em>${p.cidade}</em><br/>
      <img src="${p.imagem}" alt="${p.nome}" style="width: 150px; margin-top: 5px; border: 2px solid #D2691E; border-radius: 5px;" />
      <p style="margin-top: 5px;">${p.curiosidade}</p>
    `;

    L.marker([p.lat, p.lng])
      .addTo(map)
      .bindPopup(popupContent);
  });
}

window.onload = initMapa;
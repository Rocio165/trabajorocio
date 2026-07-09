// Base de datos de frutas organizadas por tipos/categorías
const fruits = [
    { name: "Manzana", category: "Pomáceas", icon: "🍎", description: "Rica en fibra y antioxidantes. Ideal para mantener una buena digestión." },
    { name: "Plátano", category: "Tropicales", icon: "🍌", description: "Excelente fuente de potasio y energía rápida para deportistas." },
    { name: "Naranja", category: "Cítricos", icon: "🍊", description: "Famosa por su alto contenido de Vitamina C, ideal para las defensas." },
    { name: "Fresas", category: "Berries / Bayas", icon: "🍓", description: "Bajas en calorías y repletas de antioxidantes y agua." },
    { name: "Sandía", category: "Melónides", icon: "🍉", description: "Altamente hidratante, compuesta por más de un 90% de agua." },
    { name: "Limón", category: "Cítricos", icon: "🍋", description: "Depurativo natural con potentes propiedades antibacterianas." },
    { name: "Uvas", category: "Bayas", icon: "🍇", description: "Contienen resveratrol, un gran aliado para la salud del corazón." },
    { name: "Piña", category: "Tropicales", icon: "🍍", description: "Contiene bromelina, una enzima que ayuda a digerir las proteínas." },
    { name: "Aguacate", category: "Exóticas", icon: "🥑", description: "Aporta grasas saludables (monoinsaturadas) vitales para el cerebro." },
    { name: "Cerezo", category: "Carozo / Hueso", icon: "🍒", description: "Ayudan a regular el sueño gracias a su contenido de melatonina." },
    { name: "Melocotón", category: "Carozo / Hueso", icon: "🍑", description: "Suave con el estómago y rico en betacarotenos para la piel." },
    { name: "Kiwi", category: "Exóticas", icon: "🥝", description: "Tiene incluso más Vitamina C que la naranja y mejora el tránsito intestinal." }
];

const container = document.getElementById('fruits-container');
const searchInput = document.getElementById('search-input');

// Función para renderizar las tarjetas en la pantalla
function displayFruits(fruitsList) {
    container.innerHTML = ""; // Limpiar contenedor
    
    if (fruitsList.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888;">No se encontraron frutas que coincidan.</p>`;
        return;
    }

    fruitsList.forEach(fruit => {
        const card = document.createElement('div');
        card.classList.add('fruit-card');
        
        card.innerHTML = `
            <div class="fruit-image">${fruit.icon}</div>
            <div class="fruit-info">
                <span class="category-badge">${fruit.category}</span>
                <h3>${fruit.name}</h3>
                <p>${fruit.description}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Evento de escucha para el buscador
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredFruits = fruits.filter(fruit => {
        return fruit.name.toLowerCase().includes(searchTerm) || 
               fruit.category.toLowerCase().includes(searchTerm);
    });
    
    displayFruits(filteredFruits);
});

// Carga inicial de todas las frutas al abrir la página
displayFruits(fruits);
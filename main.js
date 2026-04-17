const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const newsContainer = document.getElementById('news-container');
const btnTxt = document.getElementById('btn-txt');
let articles = [];

async function loadNews() {
    try {
        const response = await fetch(`https://newsdata.io/api/1/news?apikey=${API_KEY}&category=technology&language=es`);
        const data = await response.json();
        
        if (data.results) {
            articles = data.results;
            render(articles);
        }
    } catch (err) {
        newsContainer.innerHTML = `<p class="text-danger text-center">Error de conexión con la red.</p>`;
    }
}

function render(items) {
    newsContainer.innerHTML = '';
    items.forEach(item => {
        newsContainer.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="card card-tech text-white">
                    <img src="${item.image_url || 'https://via.placeholder.com/400x200?text=TechNews'}" class="card-img-top">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-accent">${item.title}</h5>
                        <p class="small text-secondary">Fuente: ${item.source_id}</p>
                        <p class="card-text small">${item.description ? item.description.substring(0, 100) + '...' : 'Sin descripción.'}</p>
                        <a href="${item.link}" target="_blank" class="btn-link mt-auto">Leer más <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>`;
    });
}

function downloadReport() {
    let text = "TECH PULSE REPORT - ALEX.DEVCODE\n" + "=".repeat(35) + "\n\n";
    articles.slice(0, 10).forEach((art, i) => {
        text += `${i + 1}. ${art.title.toUpperCase()}\n`;
        text += `CONTEXTO: ${art.description ? art.description.split('.')[0] : 'No disponible'}.\n`;
        text += `LINK: ${art.link}\n\n`;
    });
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'TechReport.txt';
    a.click();
}

btnTxt.addEventListener('click', downloadReport);
loadNews();
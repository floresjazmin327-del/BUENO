document.addEventListener('DOMContentLoaded', async () => {
    await loadComponents(); // Carga header y footer

    // Activar link actual del navbar
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.href.endsWith(location.pathname.split('/').pop() || 'index.html')) {
            link.classList.add('active');
        }
    });

    if (document.getElementById('historia-container')) renderHistoria();
    if (document.getElementById('Circuitos-container')) renderCircuitos();
    if (document.getElementById('Clasificacion-container')) renderClasificacion();
    if (document.getElementById('Corredores-container')) renderCorredores();
    if (document.getElementById('Equipo-container')) renderEquipo();
    if (document.getElementById('Estadio-container')) renderEstadio();
});

async function loadComponents() {
    const loadHTML = async (elementId, filePath) => {
        const element = document.getElementById(elementId);
        const response = await fetch(filePath);
        element.innerHTML = await response.text();
    };

    await loadHTML('header-placeholder', 'components/header.html');
    await loadHTML('footer-placeholder', 'components/footer.html');
}

function renderHistoria() {
    const container = document.getElementById('historia-container');

    container.innerHTML = window.historyContent.map(function (item) {
        let image = '';
        image = `<img src="${item.image}" class="img-fluid rounded mb-3 shadow-sm w-100" style="max-height:400px; object-fit: cover;">`;

        return `
        <div class="timeline-item">
            ${image}
            <div class="timeline-year">${item.year}</div>
            <h4 class="h4">${item.title}</h4>
            <p class="text-muted">${item.description}</p>
        </div>
        `;
    }).join('');
}
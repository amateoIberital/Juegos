const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRRaTLe_T5hmidfycIjzg-C3tIOSM8S6MdSnR67zL3q7n7wcyhucSCiZF0HJ05hn3Tee_mjHpG5RhpT/pub?gid=1650538239&single=true&output=csv';

let gamesData = [];
let filteredData = [];

// Elementos del DOM
const gamesBody = document.getElementById('gamesBody');
const searchInput = document.getElementById('searchInput');
const refreshBtn = document.getElementById('refreshBtn');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// Event listeners
searchInput.addEventListener('input', filterGames);
refreshBtn.addEventListener('click', loadGames);

// Cargar datos al iniciar
window.addEventListener('load', loadGames);

async function loadGames() {
    try {
        showLoading(true);
        hideError();

        const response = await fetch(SHEET_URL);
        if (!response.ok) throw new Error('Error al cargar los datos');

        const csv = await response.text();
        parseCSV(csv);
        renderTable(gamesData);

        showLoading(false);
    } catch (error) {
        console.error('Error:', error);
        showError('Error al cargar los datos: ' + error.message);
        showLoading(false);
    }
}

function parseCSV(csv) {
    const lines = csv.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());

    console.log('Headers encontrados:', headers);
    console.log('Total de filas:', lines.length - 1);

    gamesData = lines.slice(1).map(line => {
        const values = parseCSVLine(line);
        const obj = {};
        headers.forEach((header, index) => {
            obj[header] = values[index] || '';
        });
        return obj;
    });

    console.log('Primer registro:', gamesData[0]);
    filteredData = [...gamesData];
}

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === ',' && !insideQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result;
}

function filterGames() {
    const searchTerm = searchInput.value.toLowerCase();

    filteredData = gamesData.filter(game => {
        return Object.values(game).some(value =>
            String(value).toLowerCase().includes(searchTerm)
        );
    });

    renderTable(filteredData);
}

function renderTable(data) {
    gamesBody.innerHTML = '';

    if (data.length === 0) {
        gamesBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #999;">No hay juegos que coincidan con tu búsqueda</td></tr>';
        return;
    }

    data.forEach(game => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${game['Juego'] || ''}</strong></td>
            <td>${game['Jugadores'] || '-'}</td>
            <td>${game['Duración'] || '-'}</td>
            <td>${game['Edad'] || '-'}</td>
            <td>${game['Categoría'] || '-'}</td>
            <td>${game['Notas'] || '-'}</td>
        `;
        gamesBody.appendChild(row);
    });
}

function showLoading(show) {
    loadingDiv.classList.toggle('show', show);
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

function hideError() {
    errorDiv.classList.remove('show');
}

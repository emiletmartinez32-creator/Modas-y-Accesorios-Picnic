function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const el = document.getElementById('sec-' + id);
    if (el) el.classList.add('active');

    const titles = {
        dashboard: 'Dashboard',
        ventas: 'Ventas',
        compras: 'Compras',
        inventario: 'Inventario',
        categorias: 'Categorías',
        reportes: 'Reportes',
        tendencias: 'Tendencias',
    };
    document.getElementById('topbar-title').textContent = titles[id] || id;
}

function setActive(el) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
}

function setActiveByName(name) {
    document.querySelectorAll('.nav-btn').forEach(b => {
        if (b.textContent.trim().toLowerCase().includes(name)) {
            document.querySelectorAll('.nav-btn').forEach(x => x.classList.remove('active'));
            b.classList.add('active');
        }
    });
}

// Clicks para los botones de navegacion
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Boton de venta en el menu
document.querySelector('.new-sale-btn').addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => {
        if (b.textContent.includes('Ventas')) b.classList.add('active');
    });
});
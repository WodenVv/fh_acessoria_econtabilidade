document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('buscaClientes');
    const filterItems = document.querySelectorAll('.clientes-filter-item');
    const filterLabel = document.getElementById('clientesFilterLabel');
    const rows = document.querySelectorAll('table.dashboard-table tbody tr');

    if (!searchInput || !filterItems.length || !rows.length) return;

    let currentFilter = 'novo';  // "Novo" = mostrar todos

    function normalizarTexto(texto) {
        return (texto || '')
            .toString()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    function aplicarFiltros() {
        const termo = normalizarTexto(searchInput.value);

        rows.forEach(row => {
            const textoLinha = normalizarTexto(row.innerText);
            const badge = row.querySelector('.status-badge-cliente');
            const status = badge ? normalizarTexto(badge.dataset.status || badge.textContent) : '';

            const passaBusca = termo === '' || textoLinha.includes(termo);

            let passaFiltro = true;
            if (currentFilter === 'adimplente') {
                passaFiltro = status === 'adimplente';
            } else if (currentFilter === 'inadimplente') {
                passaFiltro = status === 'inadimplente';
            } else {
                // "novo" => mostra todos
                passaFiltro = true;
            }

            row.style.display = (passaBusca && passaFiltro) ? '' : 'none';
        });
    }

    // Busca em tempo real
    searchInput.addEventListener('input', aplicarFiltros);

    // Clique nos filtros
    filterItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            currentFilter = this.dataset.filter || 'novo';
            filterLabel.textContent = this.textContent.trim();
            aplicarFiltros();
        });
    });
});

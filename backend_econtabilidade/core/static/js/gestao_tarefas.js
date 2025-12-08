document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('taskSearch');
    const groupToggle = document.getElementById('groupToggle');
    const groupOptions = document.querySelectorAll('.group-option');
    const table = document.getElementById('tasksTable');
    if (!table) return;

    const rows = Array.from(table.querySelectorAll('tbody tr'));

    function normalizarTexto(txt) {
        return (txt || '').toString().trim().toLowerCase();
    }

    function obterStatus(row) {
        const td = row.querySelector('[data-field="status"]');
        return normalizarTexto(td ? td.innerText : '');
    }

    function obterCliente(row) {
        const td = row.querySelector('[data-field="cliente"]');
        return normalizarTexto(td ? td.innerText : '');
    }

    function rowPassaBusca(row, termo) {
        if (!termo) return true;
        const cliente = obterCliente(row);
        const cnpj = normalizarTexto(row.querySelector('[data-field="cnpj"]')?.innerText);
        const titulo = normalizarTexto(row.querySelector('[data-field="titulo"]')?.innerText);
        return (
            cliente.includes(termo) ||
            cnpj.includes(termo) ||
            titulo.includes(termo)
        );
    }

    function rowPassaGrupo(row, grupo) {
        const status = obterStatus(row);

        if (grupo === 'todas') {
            return true; // exibe tudo
        }


        if (grupo === 'a_vencer') {
            // considera "A Vencer" e "Em andamento" como tarefas a cuidar
            return status === 'a vencer' || status === 'em andamento' || status === '';
        }

        if (grupo === 'vencidas') {
            return status === 'vencida' || status === 'vencido';
        }

        if (grupo === 'concluidas') {
            return (
                status === 'finalizado' ||
                status === 'finalizada' ||
                status === 'concluído' ||
                status === 'concluída'
            );
        }

        if (grupo === 'por_cliente') {
            // nesse modo mostramos tudo 
            return true;
        }

        // fallback: mostra tudo
        return true;
    }

    function aplicarFiltros() {
        const termo = normalizarTexto(searchInput?.value || '');
        const grupo = groupToggle?.dataset.group || 'a_vencer';

        rows.forEach(row => {
            const okBusca = rowPassaBusca(row, termo);
            const okGrupo = rowPassaGrupo(row, grupo);
            row.style.display = okBusca && okGrupo ? '' : 'none';
        });

        // se estiver no modo "Por Cliente", reordena as linhas exibidas por nome
        if (grupo === 'por_cliente') {
            const tbody = table.querySelector('tbody');
            const visiveis = rows.filter(r => r.style.display !== 'none');
            visiveis.sort((a, b) => {
                return obterCliente(a).localeCompare(obterCliente(b), 'pt-BR');
            });
            visiveis.forEach(r => tbody.appendChild(r));
        }
    }

    // Busca em tempo real
    if (searchInput) {
        searchInput.addEventListener('input', aplicarFiltros);
    }

    // Clique nas opções de agrupamento
    groupOptions.forEach(opt => {
        opt.addEventListener('click', function (e) {
            e.preventDefault();
            const grupo = this.dataset.group;
            const label = this.innerText.trim();

            groupToggle.dataset.group = grupo;
            const spanLabel = groupToggle.querySelector('span.fw-semibold');
            if (spanLabel) spanLabel.textContent = label;

            aplicarFiltros();
        });
    });

    // Aplica filtros uma vez ao carregar
    aplicarFiltros();
});

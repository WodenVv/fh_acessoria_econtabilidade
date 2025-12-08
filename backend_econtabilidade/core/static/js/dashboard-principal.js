document.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('dasStatusChart');
    if (!canvas) {
        console.error("Canvas 'dasStatusChart' não encontrado.");
        return;
    }

    const ctx = canvas.getContext('2d');

    // 1) LER OS VALORES QUE O DJANGO JÁ JOGOU NO HTML
    const elPago = document.getElementById('count-pago');
    const elPendente = document.getElementById('count-pendente');
    const elVencido = document.getElementById('count-vencido');

    const chartData = {
        pago: parseInt(elPago?.textContent || '0', 10),
        pendente: parseInt(elPendente?.textContent || '0', 10),
        vencido: parseInt(elVencido?.textContent || '0', 10),
    };

    // 2) CORES (iguais às do CSS)
    const chartColors = {
        pago: '#8BA883',      // .status-pago
        pendente: '#F7D358',  // .status-pendente
        vencido: '#BB8B7E'    // .status-vencido
    };

    const dataValues = [chartData.pago, chartData.pendente, chartData.vencido];
    const backgroundColors = [chartColors.pago, chartColors.pendente, chartColors.vencido];

    // (opcional) garante que os spans estejam com o mesmo valor
    elPago.textContent = chartData.pago;
    elPendente.textContent = chartData.pendente;
    elVencido.textContent = chartData.vencido;

    // 3) CRIA O GRÁFICO COM OS VALORES DO BANCO
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Em dia', 'Pendente', 'Vencido'],
            datasets: [{
                label: 'Status DAS',
                data: dataValues,
                backgroundColor: backgroundColors,
                borderColor: '#fff',
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            let label = context.label || '';
                            if (label) label += ': ';
                            if (context.parsed !== null) label += context.parsed;
                            return label;
                        }
                    }
                }
            }
        }
    });
});

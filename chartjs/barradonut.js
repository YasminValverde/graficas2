// Oculta ambos canvas y luego muestra solo el que corresponde al id recibido
function showChart(id) {
    document.getElementById('myChart').style.display = 'none';   // Oculta el canvas de barras
    document.getElementById('myChart2').style.display = 'none';  // Oculta el canvas donut
    document.getElementById(id).style.display = 'block';         // Muestra el canvas seleccionado
}

// Obtiene el contexto 2D del canvas de barras (necesario para que Chart.js dibuje en él)
var ctx = document.getElementById('myChart').getContext('2d');

// Crea el gráfico de BARRAS
var myChart = new Chart(ctx, {
    type: 'bar',        // Tipo de gráfico: barras
    data : {
        // Etiquetas del eje X (nombre de cada navegador)
        labels: ['Google Chrome', 'Safari', 'Firefox', 'Edge', 'Samsung Internet', 'Opera', 'Altres'],
        datasets: [{
            label : 'Percentatge de mercat',    // Nombre que aparece en la leyenda
            data : [63.59, 19.14, 3.76, 3.41, 3.31, 2.19, 4.6],  // Valores de cada barra
            // Color de relleno de cada barra (con transparencia, por eso rgba)
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(255, 205, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(199, 199, 199, 0.2)'
            ],
            // Color del borde de cada barra (sin transparencia)
            borderColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 205, 86)',
                'rgb(75, 192, 192)',
                'rgb(153, 102, 255)',
                'rgb(255, 159, 64)',
                'rgb(199, 199, 199)'
            ],
            borderWidth: 1  // Grosor del borde de cada barra
        }]
    },
    options : {
        responsive: false,  // El gráfico NO se redimensiona con la ventana
        scales: {
            yAxes: [{
                ticks: {
                    beginAtZero : true  // El eje Y empieza desde 0
                }
            }]
        }
    }
})

// Obtiene el contexto 2D del canvas del donut
var ctx1 = document.getElementById('myChart2').getContext('2d');

// Crea el gráfico DONUT (doughnut en Chart.js)
var myChart1 = new Chart(ctx1, {
    type: 'doughnut',   // Tipo de gráfico: donut
    data: {
        labels: ['Google Chrome', 'Safari', 'Firefox', 'Edge', 'Samsung Internet', 'Opera', 'Altres'],
        datasets: [{
            label : 'Percentatge de mercat',
            data : [63.59, 19.14, 3.76, 3.41, 3.31, 2.19, 4.6],
            // Colores de relleno de cada sector
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(255, 205, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(199, 199, 199, 0.2)'
            ],
            // Colores del borde de cada sector
            borderColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(75, 192, 192)',
                'rgb(153, 102, 255)',
                'rgb(255, 159, 64)',
                'rgb(199, 199, 199)'
            ],
            borderWidth: 1  // Grosor del borde de cada sector
        }]
    },
    options: {
        responsive: false   // El gráfico NO se redimensiona con la ventana
    }
})

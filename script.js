// Variáveis de estado do jogo
let moedas = 10;
let sustentabilidade = 100;
let estoqueAlface = 0;
let progressoCrescimento = 0;
let cicloIntervalo;

// Estados da terra: 'vazio', 'preparado', 'plantado', 'regado', 'pronto'
let estadoTerra = 'vazio'; 

// Elementos do HTML
const txtMoedas = document.getElementById('moedas');
const txtSustentabilidade = document.getElementById('sustentabilidade');
const txtEstoque = document.getElementById('estoque');
const txtSolo = document.getElementById('status-solo');
const txtCrescimento = document.getElementById('crescimento-texto');
const barraProgresso = document.getElementById('progresso-barra');

// Botões
const btnPreparar = document.getElementById('btn-preparar');
const btnPlantar = document.getElementById('btn-plantar');
const btnIrrigar = document.getElementById('btn-irrigar');
const btnColher = document.getElementById('btn-colher');
const btnVender = document.getElementById('btn-vender');

// --- LÓGICA DO JOGO ---

// 1. Preparar o solo
btnPreparar.addEventListener('click', () => {
    estadoTerra = 'preparado';
    txtSolo.innerText = "Solo: Adubado organicamente (Pronto para plantar!)";
    txtSolo.style.color = "#5d4037"; // Marrom escuro
    
    btnPreparar.disabled = true;
    btnPlantar.disabled = false;
});

// 2. Plantar
btnPlantar.addEventListener('click', () => {
    if (moedas >= 2) {
        moedas -= 2;
        estadoTerra = 'plantado';
        txtMoedas.innerText = moedas;
        txtSolo.innerText = "Solo: Sementes plantadas. Precisa de água!";
        
        btnPlantar.disabled = true;
        btnIrrigar.disabled = false;
    } else {
        alert("Moedas insuficientes para comprar sementes!");
    }
});

// 3. Irrigar (Gotejamento Sustentável)
btnIrrigar.addEventListener('click', () => {
    estadoTerra = 'regado';
    sustentabilidade += 5; // Recompensa por manejo inteligente
    if(sustentabilidade > 100) sustentabilidade = 100;
    
    txtSustentabilidade.innerText = sustentabilidade;
    txtSolo.innerText = "Solo: Irrigado por gotejamento (Crescendo...)";
    btnIrrigar.disabled = true;

    // Inicia o crescimento da planta
    iniciarCrescimento();
});

// Função que simula o tempo de crescimento
function iniciarCrescimento() {
    progressoCrescimento = 0;
    barraProgresso.style.width = "0%";
    
    cicloIntervalo = setInterval(() => {
        progressoCrescimento += 10;
        txtCrescimento.innerText = `Crescimento: ${progressoCrescimento}%`;
        barraProgresso.style.width = `${progressoCrescimento}%`;

        if (progressoCrescimento >= 100) {
            clearInterval(cicloIntervalo);
            estadoTerra = 'pronto';
            txtSolo.innerText = "Solo: Alface pronto para colheita! 🥬";
            btnColher.disabled = false;
        }
    }, 400); // Atualiza a cada 400 milissegundos
}

// 4. Colher
btnColher.addEventListener('click', () => {
    estoqueAlface += 1;
    txtEstoque.innerText = estoqueAlface;
    
    // Reseta o ciclo do campo
    estadoTerra = 'vazio';
    progressoCrescimento = 0;
    txtCrescimento.innerText = "Crescimento: 0%";
    barraProgresso.style.width = "0%";
    txtSolo.innerText = "Solo: Seco e sem preparo";
    txtSolo.style.color = "#333";

    btnColher.disabled = true;
    btnPreparar.disabled = false; // Permite começar de novo
});

// 5. Vender na feira
btnVender.addEventListener('click', () => {
    if (estoqueAlface > 0) {
        estoqueAlface -= 1;
        moedas += 5; // Dá o lucro
        
        txtEstoque.innerText = estoqueAlface;
        txtMoedas.innerText = moedas;
    } else {
        alert("Você não tem alface no estoque para vender!");
    }
});
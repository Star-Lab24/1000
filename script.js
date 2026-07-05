/* ==========================================================
   1000 MOTIVOS ❤️
   Feito com amor para a Issara
========================================================== */

/* ==========================================================
   ELEMENTOS
========================================================== */

const reasonText = document.getElementById("reasonText");
const reasonNumber = document.getElementById("reasonNumber");

const previousButton = document.getElementById("previousReason");
const nextButton = document.getElementById("nextReason");
const randomButton = document.getElementById("randomReason");

const copyButton = document.getElementById("copyReason");
const favoriteButton = document.getElementById("favoriteReason");
const favoritesButton = document.getElementById("showFavorites");

const favoritesModal = document.getElementById("favoritesModal");
const closeFavorites = document.getElementById("closeFavorites");
const favoritesList = document.getElementById("favoritesList");

const specialModal = document.getElementById("specialModal");
const closeSpecial = document.getElementById("closeSpecial");
const specialMessage = document.getElementById("specialMessage");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

/* ==========================================================
   CHAVES LOCAL STORAGE
========================================================== */

const STORAGE = {

    FAVORITOS: "1000MotivosFavoritos",

    VISTOS: "1000MotivosVistos",

    ULTIMO: "1000MotivosUltimo",

    ESPECIAIS: "1000MotivosEspeciais"

};

/* ==========================================================
   ESTADO DA APLICAÇÃO
========================================================== */

const app = {

    indiceAtual: 0,

    favoritos: [],

    vistos: [],

    especiais: []

};

/* ==========================================================
   MOTIVOS ESPECIAIS
========================================================== */

const motivosEspeciais = [

    10,
    25,
    50,
    100,
    250,
    500,
    750,
    1000

];

/* ==========================================================
   LOCAL STORAGE
========================================================== */

function carregarDados(){

    app.favoritos = JSON.parse(

        localStorage.getItem(STORAGE.FAVORITOS)

    ) || [];

    app.vistos = JSON.parse(

        localStorage.getItem(STORAGE.VISTOS)

    ) || [];

    app.especiais = JSON.parse(

        localStorage.getItem(STORAGE.ESPECIAIS)

    ) || [];

    app.indiceAtual = Number(

        localStorage.getItem(STORAGE.ULTIMO)

    ) || 0;

}

function salvarDados(){

    localStorage.setItem(

        STORAGE.FAVORITOS,

        JSON.stringify(app.favoritos)

    );

    localStorage.setItem(

        STORAGE.VISTOS,

        JSON.stringify(app.vistos)

    );

    localStorage.setItem(

        STORAGE.ESPECIAIS,

        JSON.stringify(app.especiais)

    );

    localStorage.setItem(

        STORAGE.ULTIMO,

        app.indiceAtual

    );

}

/* ==========================================================
   INICIALIZAÇÃO
========================================================== */

function iniciar(){

    carregarDados();

    mostrarMotivo(app.indiceAtual);

    atualizarBarra();

    atualizarBotaoFavorito();

}

document.addEventListener(

    "DOMContentLoaded",

    iniciar

);

/* ==========================================================
   MOSTRAR MOTIVO
========================================================== */

function mostrarMotivo(indice){

    if(indice < 0){

        indice = motivos.length - 1;

    }

    if(indice >= motivos.length){

        indice = 0;

    }

    app.indiceAtual = indice;

    salvarDados();

    reasonText.style.opacity = "0";

    reasonText.style.transform = "translateY(20px)";

    setTimeout(()=>{

        reasonText.textContent = motivos[indice];

        reasonNumber.textContent =

            "#" +

            String(indice + 1).padStart(3,"0");

        reasonText.style.opacity = "1";

        reasonText.style.transform = "translateY(0)";

    },180);

    registrarVisualizacao(indice);

    atualizarBotaoFavorito();

    atualizarBarra();

    verificarMotivoEspecial();

}

/* ==========================================================
   VISUALIZAÇÃO
========================================================== */

function registrarVisualizacao(indice){

    if(app.vistos.includes(indice)){

        return;

    }

    app.vistos.push(indice);

    salvarDados();

}

/* ==========================================================
   PROGRESSO
========================================================== */

function atualizarBarra(){

    const vistos = app.vistos.length;

    const total = motivos.length;

    const porcentagem =

        (vistos / total) * 100;

    progressFill.style.width =

        porcentagem + "%";

    progressText.textContent =

        `${vistos} de ${total} motivos descobertos`;

}

/* ==========================================================
   NAVEGAÇÃO
========================================================== */

function proximoMotivo(){

    mostrarMotivo(

        app.indiceAtual + 1

    );

}

function motivoAnterior(){

    mostrarMotivo(

        app.indiceAtual - 1

    );

}

function motivoAleatorio(){

    if(motivos.length <= 1){

        return;

    }

    let novoIndice;

    do{

        novoIndice = Math.floor(

            Math.random() *

            motivos.length

        );

    }

    while(

        novoIndice ===

        app.indiceAtual

    );

    mostrarMotivo(novoIndice);

}

/* ==========================================================
   EVENTOS DE NAVEGAÇÃO
========================================================== */

nextButton.addEventListener(

    "click",

    proximoMotivo

);

previousButton.addEventListener(

    "click",

    motivoAnterior

);

randomButton.addEventListener(

    "click",

    motivoAleatorio

);

/* ==========================================================
   FAVORITOS
========================================================== */

function motivoEstaFavoritado(indice){

    return app.favoritos.some(

        item => item.id === indice

    );

}

function atualizarBotaoFavorito(){

    if(motivoEstaFavoritado(app.indiceAtual)){

        favoriteButton.textContent =

            "❤️ Favoritado";

    }

    else{

        favoriteButton.textContent =

            "🤍 Favoritar";

    }

}

function alternarFavorito(){

    if(motivoEstaFavoritado(app.indiceAtual)){

        app.favoritos = app.favoritos.filter(

            item => item.id !== app.indiceAtual

        );

    }

    else{

        app.favoritos.push({

            id: app.indiceAtual,

            texto: motivos[app.indiceAtual]

        });

        app.favoritos.sort(

            (a,b)=>a.id-b.id

        );

    }

    salvarDados();

    atualizarBotaoFavorito();

}

favoriteButton.addEventListener(

    "click",

    alternarFavorito

);

/* ==========================================================
   COPIAR MOTIVO
========================================================== */

copyButton.addEventListener(

    "click",

    async()=>{

        const texto =

`❤️ Motivo ${String(app.indiceAtual + 1).padStart(3,"0")}

${motivos[app.indiceAtual]}

Com todo o meu amor,
James ❤️`;

        try{

            await navigator.clipboard.writeText(texto);

            const textoOriginal =

                copyButton.textContent;

            copyButton.textContent =

                "✅ Copiado!";

            setTimeout(()=>{

                copyButton.textContent =

                    textoOriginal;

            },1800);

        }

        catch{

            alert(

                "Não foi possível copiar o motivo."

            );

        }

    }

);

/* ==========================================================
   MODAL FAVORITOS
========================================================== */

function abrirFavoritos(){

    favoritesList.innerHTML = "";

    if(app.favoritos.length === 0){

        favoritesList.innerHTML =

        `
        <div class="empty-state">

            ❤️

            <span>

                Você ainda não favoritou nenhum motivo.

            </span>

        </div>
        `;

    }

    else{

        app.favoritos.forEach(item=>{

            const card =

                document.createElement("div");

            card.className =

                "favorite-card";

            card.innerHTML =

            `
            <h3>

                ❤️ Motivo #${String(item.id + 1).padStart(3,"0")}

            </h3>

            <p>

                ${item.texto}

            </p>
            `;

            card.addEventListener(

                "click",

                ()=>{

                    fecharFavoritos();

                    mostrarMotivo(item.id);

                }

            );

            favoritesList.appendChild(card);

        });

    }

    favoritesModal.classList.add(

        "active"

    );

}

function fecharFavoritos(){

    favoritesModal.classList.remove(

        "active"

    );

}

favoritesButton.addEventListener(

    "click",

    abrirFavoritos

);

closeFavorites.addEventListener(

    "click",

    fecharFavoritos

);

/* ==========================================================
   MOTIVOS ESPECIAIS
========================================================== */

function verificarMotivoEspecial(){

    const numero = app.indiceAtual + 1;

    if(!motivosEspeciais.includes(numero)){

        return;

    }

    if(app.especiais.includes(numero)){

        return;

    }

    app.especiais.push(numero);

    salvarDados();

    specialMessage.innerHTML =

    `
    ❤️ Você encontrou o motivo especial
    <strong>#${numero}</strong>!

    <br><br>

    Continue explorando...

    Ainda existem muitos motivos esperando
    por você. 💖
    `;

    specialModal.classList.add(

        "active"

    );

}

/* ==========================================================
   FECHAR MODAL ESPECIAL
========================================================== */

function fecharEspecial(){

    specialModal.classList.remove(

        "active"

    );

}

closeSpecial.addEventListener(

    "click",

    fecharEspecial

);

/* ==========================================================
   FECHAR MODAIS CLICANDO FORA
========================================================== */

window.addEventListener(

    "click",

    (event)=>{

        if(event.target === favoritesModal){

            fecharFavoritos();

        }

        if(event.target === specialModal){

            fecharEspecial();

        }

    }

);

/* ==========================================================
   TECLADO
========================================================== */

document.addEventListener(

    "keydown",

    (event)=>{

        switch(event.key){

            case "ArrowLeft":

                motivoAnterior();

            break;

            case "ArrowRight":

                proximoMotivo();

            break;

            case " ":

                event.preventDefault();

                motivoAleatorio();

            break;

            case "Escape":

                fecharFavoritos();

                fecharEspecial();

            break;

        }

    }

);

/* ==========================================================
   COMPLETO
========================================================== */

function verificarConclusao(){

    if(app.vistos.length !== motivos.length){

        return;

    }

    progressText.textContent =

        "❤️ Parabéns! Você encontrou todos os 1000 motivos.";

}

/* ==========================================================
   ATUALIZAÇÃO DA BARRA
========================================================== */

const atualizarBarraOriginal = atualizarBarra;

atualizarBarra = function(){

    atualizarBarraOriginal();

    verificarConclusao();

};

/* ==========================================================
   ANIMAÇÃO INICIAL
========================================================== */

window.addEventListener(

    "load",

    ()=>{

        setTimeout(()=>{

            progressFill.style.transition =

                "width .8s ease";

            atualizarBarra();

        },300);

    }

);

/* ==========================================================
   MENSAGEM
========================================================== */

console.clear();

console.log(

`❤️ 1000 Motivos

Feito especialmente para a Issara.

Cada motivo representa um detalhe,
uma lembrança ou um sentimento.

Espero que, sempre que abrir esta página,
você encontre mais um motivo para sorrir.

Com todo o meu amor.

— James ❤️`

);
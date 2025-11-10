var api = `https://fakestoreapi.com/products`;
var stars = 0;
var respJson;
var ordem = 0;
var menuFiltro = 0;
let products = [];

async function onLoad(){
    loadProducts();
}
async function loadProducts() {
    var resp = await fetch(api);
    respJson = await resp.json();
    for (let i = 0; i < 20; i++) {
        products.push(respJson[i]);
        let produto = respJson[i];
        renderizar(produto);
    }
}
function renderizarTudo(){
    products.forEach(p => {
        renderizar(p);
    });
}
function searchProd(){
    const texto = document.getElementById("pesquisa").value.toLowerCase();
    const filtrados = products.filter(p =>
        p.title.toLowerCase().includes(texto)
    );
    document.querySelector(".produtos").innerHTML = "";
    filtrados.forEach(p => renderizar(p));
}
function menuFiltrar(){
    const divFiltrar = document.getElementById("divFiltro");
    if (menuFiltro == 0) {
        divFiltrar.style.display = "flex";
        menuFiltro = 1;
    } else {
        divFiltrar.style.display = "none";
        menuFiltro = 0;
    }
}

function ordenarPreco(){
    document.querySelector(".produtos").innerHTML = "";
    products.sort((a, b) => {
        return ordem === 0 ? a.price - b.price : b.price - a.price;
    });
    renderizarTudo();
}
function ordenarAlfa(){
    document.querySelector(".produtos").innerHTML = "";
    products.sort((a,b) => {
        return ordem === 0 ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title);
    });
    renderizarTudo();
}
function ordemAlterada(){
    const ordemBotao = document.getElementById("ordem");
    if (ordem == 0){
        ordemBotao.innerHTML = "Crescente";
        ordem = 1;
    }else{
        ordemBotao.innerHTML = "Descrescente"
        ordem = 0;
    }
}
function renderizar(info){
    const div_prod = document.querySelector(".produtos");

    const produto_div = document.createElement("div");
    const produto_nome = document.createElement("h4");
    const produto_img = document.createElement("img");
    const preco = document.createElement("p");
    const descript_prod = document.createElement("p");
    const button_carrinho = document.createElement("button");

    const classif_div = document.createElement("div");
    const nota_div = document.createElement("div");
    const aval = document.createElement("p");


    let roundRate = parseInt(info.rating.rate);

    for (let i = 1; i <= 5; i++) {
        if (i <= roundRate){
            let rating = document.createElement("i");
            rating.className = "bi bi-star-fill";
            classif_div.appendChild(rating);
        }else{
            let notRated = document.createElement("i");
            notRated.className = "bi bi-star";
            classif_div.appendChild(notRated)
        }
    }


    produto_div.className = "div-produto";

    produto_nome.innerHTML = info.title;
    produto_img.src = info.image;
    preco.innerHTML = `R$${info.price}`;
    descript_prod.innerHTML = info.description;
    aval.innerHTML = `Avaliações: ${info.rating.count}`;
    button_carrinho.innerHTML = "Adicionar ao carrinho";
    button_carrinho.addEventListener('click', function(){
        adicionarAoCarrinho(info.title, info.price);
    });

    produto_div.appendChild(produto_nome);
    produto_div.appendChild(produto_img);
    produto_div.appendChild(classif_div);
    produto_div.appendChild(preco);
    produto_div.appendChild(descript_prod);
    produto_div.appendChild(button_carrinho);

    classif_div.appendChild(aval);

    div_prod.appendChild(produto_div);
}
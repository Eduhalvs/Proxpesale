document.addEventListener("DOMContentLoaded", () => {

const USER_KEY = "prospex_user";
const USERS_KEY = "prospex_users";

// =============================
// FUNÇÕES BÁSICAS
// =============================

function getUser(){
    try{
        return JSON.parse(localStorage.getItem(USER_KEY));
    }catch{
        return null;
    }
}

function setUser(user){
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function getUsers(){
    try{
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    }catch{
        return [];
    }
}

function setUsers(users){
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function logout(){
    localStorage.removeItem(USER_KEY);
    window.location.href = "index.html";
}

// =============================
// PROTEÇÃO DE ROTAS
// =============================

const user = getUser();

const path = window.location.pathname.toLowerCase();

const isPublicPage =
  path.includes("index") ||
  path.includes("login") ||
  path.includes("cadastro") ||
  path.includes("quem-somos");

if (!isPublicPage && !user) {
  window.location.href = "login.html";
  return;
}

// =============================
// NAVBAR
// =============================

const userBox = document.querySelector("#userBox");
const userEmail = document.querySelector("#userEmail");
const btnLogout = document.querySelector("#btnLogout");

const navEntrar = document.querySelector("#navEntrar");
const navCadastrar = document.querySelector("#navCadastrar");

if(user){
    if(userBox) userBox.style.display = "flex";
    if(userEmail) userEmail.textContent = user.email;

    if(navEntrar) navEntrar.style.display = "none";
    if(navCadastrar) navCadastrar.style.display = "none";

}else{

    if(userBox) userBox.style.display = "none";

}

if(btnLogout){
    btnLogout.addEventListener("click", logout);
}

// =============================
// MENU INTELIGENTE
// =============================

const navEmpresa = document.querySelector("#navEmpresa");
const navSdr = document.querySelector("#navSdr");
const navOps = document.querySelector("#navOps");
const navPublicar = document.querySelector("#navPublicar");

if(!user){

if(navEmpresa) navEmpresa.style.display = "none";
if(navSdr) navSdr.style.display = "none";
if(navOps) navOps.style.display = "none";
if(navPublicar) navPublicar.style.display = "none";

}

if(user && user.tipo === "empresa"){

if(navSdr) navSdr.style.display = "none";

}

if(user && user.tipo === "sdr"){

if(navEmpresa) navEmpresa.style.display = "none";
if(navPublicar) navPublicar.style.display = "none";

}

// =============================
// CADASTRO
// =============================

const formCadastro = document.querySelector("#formCadastro");

if(formCadastro){

const tipo = document.querySelector("#cadTipo");
const empresaFields = document.querySelector("#empresaFields");
const sdrFields = document.querySelector("#sdrFields");

tipo.addEventListener("change", ()=>{

if(tipo.value === "empresa"){
empresaFields.style.display = "block";
sdrFields.style.display = "none";
}

if(tipo.value === "sdr"){
empresaFields.style.display = "none";
sdrFields.style.display = "block";
}

});

formCadastro.addEventListener("submit",(e)=>{
e.preventDefault();

const email = document.querySelector("#cadEmail").value;
const senha = document.querySelector("#cadSenha").value;
const tipoConta = document.querySelector("#cadTipo").value;

if(!email || !senha || !tipoConta){
alert("Preencha todos os campos.");
return;
}

let users = getUsers();

const exists = users.find(u => u.email === email);

if(exists){
alert("Email já cadastrado.");
return;
}

let newUser = {
email: email,
senha: senha,
tipo: tipoConta
};

users.push(newUser);

setUsers(users);

setUser({
email: email,
tipo: tipoConta
});

if(tipoConta === "empresa"){
window.location.href = "empresa.html";
}else{
window.location.href = "sdr.html";
}

});

}

// =============================
// LOGIN
// =============================

const formLogin = document.querySelector("#formLogin");

if(formLogin){

formLogin.addEventListener("submit",(e)=>{

e.preventDefault();

const email = document.querySelector("#loginEmail").value;
const senha = document.querySelector("#loginSenha").value;
const tipo = document.querySelector("#loginTipo").value;

let users = getUsers();

const userFound = users.find(u =>
u.email === email &&
u.senha === senha &&
u.tipo === tipo
);

if(!userFound){
alert("Credenciais inválidas.");
return;
}

setUser({
email: userFound.email,
tipo: userFound.tipo
});

if(tipo === "empresa"){
window.location.href = "empresa.html";
}else{
window.location.href = "sdr.html";
}

});

}

});
// =============================
// PUBLICAR OPORTUNIDADE
// =============================

const formPublicar = document.querySelector("#formPublicar");

if(formPublicar){

formPublicar.addEventListener("submit",(e)=>{

e.preventDefault();

const projeto = document.querySelector("#nomeProjeto").value;
const descricao = document.querySelector("#descricao").value;
const valor = document.querySelector("#valorLead").value;
const regiao = document.querySelector("#regiao").value;
const prazo = document.querySelector("#prazo").value;

let oportunidades = JSON.parse(localStorage.getItem("oportunidades")) || [];

const nova = {
projeto,
descricao,
valor,
regiao,
prazo
};

oportunidades.push(nova);

localStorage.setItem("oportunidades", JSON.stringify(oportunidades));

alert("Oportunidade publicada!");

window.location.href = "oportunidades.html";

});

}

// =============================
// LISTAR OPORTUNIDADES
// =============================

const lista = document.querySelector("#listaOportunidades");

if(lista){

let oportunidades = JSON.parse(localStorage.getItem("oportunidades")) || [];

oportunidades.forEach((op)=>{

const card = document.createElement("div");

card.innerHTML = `
<h3>${op.projeto}</h3>
<p>${op.descricao}</p>
<p>💰 ${op.valor}</p>
<p>📍 ${op.regiao}</p>
<p>⏳ ${op.prazo}</p>

<button class="aceitar">Aceitar</button>
<hr>
`;

lista.appendChild(card);

});

}

// =============================
// ACEITAR OPORTUNIDADE
// =============================

document.addEventListener("click",(e)=>{

if(e.target.classList.contains("aceitar")){
alert("Você aceitou essa oportunidade!");
}

});// =============================
// EMPRESA - MINHAS OPORTUNIDADES
// =============================

const listaMinhasOportunidades = document.querySelector("#listaMinhasOportunidades");
const totalPublicadas = document.querySelector("#totalPublicadas");

if (listaMinhasOportunidades && user && user.tipo === "empresa") {
    let oportunidades = JSON.parse(localStorage.getItem("oportunidades")) || [];

    const minhas = oportunidades.filter(op => op.empresa === user.email);

    if (totalPublicadas) {
        totalPublicadas.textContent = minhas.length;
    }

    if (minhas.length === 0) {
        listaMinhasOportunidades.innerHTML = `
            <p class="sub">Você ainda não publicou nenhuma oportunidade.</p>
        `;
    } else {
        minhas.forEach((op) => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${op.projeto}</h3>
                <p class="note">${op.descricao}</p>
                <p class="note" style="margin-top:10px;">
                    <span class="pill">💰 ${op.valor}</span>
                    <span class="pill">📍 ${op.regiao}</span>
                    <span class="pill">⏳ ${op.prazo}</span>
                </p>
            `;

            listaMinhasOportunidades.appendChild(card);
        });
    }
}
// =============================
// SDR - LISTA DE OPORTUNIDADES
// =============================

const listaSdrOportunidades = document.querySelector("#listaSdrOportunidades");
const totalOportunidadesSdr = document.querySelector("#totalOportunidadesSdr");

if (listaSdrOportunidades && user && user.tipo === "sdr") {
    let oportunidades = JSON.parse(localStorage.getItem("oportunidades")) || [];

    if (totalOportunidadesSdr) {
        totalOportunidadesSdr.textContent = oportunidades.length;
    }

    if (oportunidades.length === 0) {
        listaSdrOportunidades.innerHTML = `
            <p class="sub">Nenhuma oportunidade disponível no momento.</p>
        `;
    } else {
        oportunidades.forEach((op, index) => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${op.projeto}</h3>
                <p class="note">${op.descricao}</p>
                <p class="note" style="margin-top:10px;">
                    <span class="pill">💰 ${op.valor}</span>
                    <span class="pill">📍 ${op.regiao}</span>
                    <span class="pill">⏳ ${op.prazo}</span>
                </p>
                <div class="actions">
                    <button class="btn success btnAceitarOportunidade" data-index="${index}">
                        Aceitar
                    </button>
                </div>
            `;

            listaSdrOportunidades.appendChild(card);
        });
    }
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnAceitarOportunidade")) {
        alert("Você aceitou essa oportunidade!");
    }
});
// =============================
// SDR - ACEITAR OPORTUNIDADE
// =============================

const SDR_OPS_KEY = "prospex_sdr_ops";

function getMinhasSdr(){
    try{
        return JSON.parse(localStorage.getItem(SDR_OPS_KEY)) || [];
    }catch{
        return [];
    }
}

function setMinhasSdr(lista){
    localStorage.setItem(SDR_OPS_KEY, JSON.stringify(lista));
}

function renderMinhasSdr(){

    const lista = document.querySelector("#listaMinhasSdr");

    if(!lista || !user || user.tipo !== "sdr") return;

    const minhas = getMinhasSdr().filter(op => op.sdr === user.email);

    if(minhas.length === 0){
        lista.innerHTML = `
        <p class="sub">Você ainda não aceitou nenhuma oportunidade.</p>
        `;
        return;
    }

    lista.innerHTML = "";

    minhas.forEach((op)=>{

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
        <h3>${op.projeto}</h3>
        <p class="note">${op.descricao}</p>

        <p class="note" style="margin-top:10px;">
        <span class="pill">💰 ${op.valor}</span>
        <span class="pill">📍 ${op.regiao}</span>
        <span class="pill">⏳ ${op.prazo}</span>
        </p>

        <p class="note" style="margin-top:10px;">
        Aceita por: ${op.sdr}
        </p>
        `;

        lista.appendChild(card);

    });

}

document.addEventListener("click",(e)=>{

if(!e.target.classList.contains("btnAceitarOportunidade")) return;
if(!user || user.tipo !== "sdr") return;

const index = Number(e.target.getAttribute("data-index"));

const oportunidades = JSON.parse(localStorage.getItem("oportunidades")) || [];

const op = oportunidades[index];

if(!op) return;

let minhas = getMinhasSdr();

const jaExiste = minhas.some(item =>
item.projeto === op.projeto &&
item.sdr === user.email
);

if(jaExiste){
alert("Você já aceitou essa oportunidade.");
return;
}

minhas.push({
...op,
sdr: user.email,
aceitaEm: Date.now()
});

setMinhasSdr(minhas);

alert("Você aceitou essa oportunidade!");

renderMinhasSdr();

});

// render inicial
renderMinhasSdr();
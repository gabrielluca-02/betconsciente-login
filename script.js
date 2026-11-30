let modo = "login"; // "login" ou "cadastro"
const $ = id => document.getElementById(id);

// Lê e grava a lista de usuários no navegador (localStorage)
function lerUsuarios(){
  try { return JSON.parse(localStorage.getItem("bc_usuarios")) || []; }
  catch(e){ return []; }
}
function salvarUsuarios(lista){
  try { localStorage.setItem("bc_usuarios", JSON.stringify(lista)); return true; }
  catch(e){ return false; }
}

// Nunca guardamos a senha pura: guardamos o hash SHA-256
async function hash(texto){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,"0")).join("");
}

function mensagem(texto, tipo){
  $("msg").textContent = texto;
  $("msg").className = tipo || "";
}

function trocarModo(novo){
  modo = novo;
  $("tabLogin").classList.toggle("on", novo === "login");
  $("tabCad").classList.toggle("on", novo === "cadastro");
  $("campoNome").classList.toggle("hidden", novo === "login");
  $("enviar").textContent = novo === "login" ? "Entrar" : "Criar conta";
  mensagem("");
}

async function cadastrar(nome, email, senha){
  if (nome.length < 2) return mensagem("Informe seu nome.", "err");
  if (!/^\S+@\S+\.\S+$/.test(email)) return mensagem("E-mail inválido.", "err");
  if (senha.length < 6) return mensagem("A senha precisa ter ao menos 6 caracteres.", "err");

  const usuarios = lerUsuarios();
  if (usuarios.some(u => u.email === email)) return mensagem("Este e-mail já está cadastrado.", "err");

  usuarios.push({ nome, email, senha: await hash(senha) });
  if (!salvarUsuarios(usuarios)) return mensagem("Não foi possível salvar o cadastro.", "err");

  trocarModo("login");
  mensagem("Cadastro feito! Agora é só entrar.", "ok");
}

async function entrar(email, senha){
  const usuario = lerUsuarios().find(u => u.email === email);
  if (!usuario || usuario.senha !== await hash(senha)) {
    return mensagem("E-mail ou senha incorretos.", "err");
  }
  $("auth").classList.add("hidden");
  $("home").classList.remove("hidden");
  $("ola").textContent = "Olá, " + usuario.nome + "!";
  mensagem("");
}

$("tabLogin").onclick = () => trocarModo("login");
$("tabCad").onclick = () => trocarModo("cadastro");
$("sair").onclick = () => {
  $("home").classList.add("hidden");
  $("auth").classList.remove("hidden");
  $("senha").value = "";
  mensagem("Você saiu da conta.", "ok");
};
$("enviar").onclick = () => {
  const nome = $("nome").value.trim();
  const email = $("email").value.trim().toLowerCase();
  const senha = $("senha").value;
  modo === "login" ? entrar(email, senha) : cadastrar(nome, email, senha);
};

# BetConsciente – Login e Cadastro

Protótipo simples de cadastro e login do aplicativo **BetConsciente**, projeto integrador de extensão VII (SENAC – Análise e Desenvolvimento de Sistemas).

## Funcionalidades
- Cadastro com nome, e-mail e senha (validação de campos e e-mail duplicado)
- Login com verificação de e-mail e senha
- Senha armazenada como hash SHA-256 (nunca em texto puro)
- Dados salvos no `localStorage` do navegador

## Como usar
Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

> Observação: o `crypto.subtle` (usado no hash) exige `https` ou `localhost`/arquivo local. Abrir direto o arquivo funciona na maioria dos navegadores; se não funcionar, use a extensão Live Server do VS Code.

## Estrutura
```
index.html   -> estrutura da página
style.css    -> estilos (tema claro/escuro automático)
script.js    -> lógica de cadastro e login
```

## Limitações
Por rodar apenas no navegador, serve como protótipo. Em produção, cadastro e login devem ficar em um back-end (por exemplo, Java com Spring Boot) com banco de dados e hash de senha com bcrypt.

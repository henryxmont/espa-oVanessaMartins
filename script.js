// MENU PARA CELULAR
const botaoMenu = document.getElementById("botaoMenu");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");
});

// WHATSAPP
// Altere o número abaixo para o WhatsApp da empresa.
// Use o código do Brasil (55) + DDD + número, sem espaços ou símbolos.
const numeroWhatsApp = "5581999999999";

const mensagem = "Olá! Gostaria de saber mais sobre os procedimentos do Espaço Vanessa Martins.";
const linkWhatsApp = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensagem);

document.getElementById("linkWhatsApp").href = linkWhatsApp;

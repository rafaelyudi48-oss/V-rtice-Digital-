
// VÉRTICE DIGITAL — FUNCIONALIDADES

document.addEventListener("DOMContentLoaded", () => {

    // Atualização automática do ano no rodapé
    const ano = document.querySelector("footer p");

    if (ano) {
        ano.textContent = `© ${new Date().getFullYear()} Vértice Digital. Todos os direitos reservados.`;
    }

    // Navegação suave entre as seções
    document.querySelectorAll('nav a, .botao').forEach(link => {
        link.addEventListener("click", function(event) {
            const destino = document.querySelector(this.getAttribute("href"));

            if (destino) {
                event.preventDefault();
                destino.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    console.log("Vértice Digital carregada com sucesso.");
});

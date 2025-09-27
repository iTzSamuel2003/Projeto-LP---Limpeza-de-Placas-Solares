console.log("JavaScript da SolarClean carregado com sucesso!");

// =================================== */
// ✨ LÓGICA DO MENU HAMBÚRGUER ✨
// =================================== */

// Espera todo o HTML carregar para executar o script
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const navLinks = document.querySelector('header nav ul');

    // Verifica se os elementos existem antes de adicionar o evento
    if (hamburgerIcon && navLinks) {
        hamburgerIcon.addEventListener('click', () => {
            // Adiciona ou remove a classe 'active' da lista de links
            navLinks.classList.toggle('active');
        });
    }
});

// =================================== */
// ✨ LÓGICA DA GALERIA LIGHTBOX ✨
// =================================== */
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona todos os links dentro dos itens da galeria
    const galleryLinks = document.querySelectorAll('.gallery-item a');
    
    // Para cada link encontrado...
    galleryLinks.forEach(link => {
        // Adiciona um "escutador" de clique
        link.addEventListener('click', event => {
            // 1. Previne o comportamento padrão do link (que seria abrir a imagem em outra página)
            event.preventDefault();

            // 2. Pega a URL da imagem grande do atributo 'href' do link
            const imageUrl = event.currentTarget.href;

            // 3. Usa a biblioteca basicLightbox para criar e mostrar a imagem grande
            basicLightbox.create(`
                <img src="${imageUrl}" width="800" height="600">
            `).show();
        });
    });

});
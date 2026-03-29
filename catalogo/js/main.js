import { profileData } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    console.log('Nome do perfil:', nomePerfil);
    console.log('Imagem do perfil:', imagemPerfil);

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Selecionar categorias baseadas no perfil
    const categories = profileData[nomePerfil] || [
        {
            title: "Filmes Preferidos",
            items: [
                {
                    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX2XJgWiFGpSjdg7lvDI-ul14m7_Yd-7azCA&s",
                    youtube: "https://www.youtube.com/watch?v=XINddkzfTzM&list=RDXINddkzfTzM&start_radio=1"
                }
            ]
        }
    ];

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});

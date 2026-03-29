document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile a');

    profileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent immediate navigation
            const profile = link.closest('.profile');
            const name = profile.dataset.name;
            const image = profile.dataset.image;

            if (name && image) {
                localStorage.setItem('perfilAtivoNome', name);
                localStorage.setItem('perfilAtivoImagem', image);
            }

            // Now navigate
            window.location.href = link.href;
        });
    });
});
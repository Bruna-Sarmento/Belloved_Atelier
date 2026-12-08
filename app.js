document.addEventListener("DOMContentLoaded", () => {
    const ceu = document.getElementById("ceu");
    if (!ceu) return;

    const totalEstrelas = 65;
    const tipos = ["pequena", "pequena", "media", "grande"];

    for (let i = 0; i < totalEstrelas; i++) {
        const estrela = document.createElement("span");
        const tipo = tipos[Math.floor(Math.random() * tipos.length)];

        estrela.classList.add("estrela", tipo);
        estrela.style.top = `${Math.random() * 96 + 2}%`;
        estrela.style.left = `${Math.random() * 96 + 2}%`;
        estrela.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
        estrela.style.animationDuration = `${(Math.random() * 2 + 2).toFixed(2)}s`;

        ceu.appendChild(estrela);
    }
});
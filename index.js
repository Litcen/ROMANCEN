const lista = document.getElementById('lista-comentarios');
const TIEMPO_DE_VIDA = 172800000;

function agregarComentario() {
    const textarea = document.getElementById('comentario');
    const texto = textarea.value.trim();
    if (texto === '') return;
    const comentario = {
        texto: texto,
        timestamp: Date.now()
    };
    guardarComentario(comentario);
    textarea.value = '';
    mostrarComentarios();
}
function guardarComentario(comentario) {
    let comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    comentarios.push(comentario);
    localStorage.setItem('comentarios', JSON.stringify(comentarios));
}
function mostrarComentarios() {
    lista.innerHTML = '';
    let comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    const ahora = Date.now();
    comentarios = comentarios.filter(c => ahora - c.timestamp < TIEMPO_DE_VIDA);
    localStorage.setItem('comentarios', JSON.stringify(comentarios));
    comentarios.forEach(c => {
        const li = document.createElement('li');
        li.textContent = c.texto;
        lista.appendChild(li);
    });
}
mostrarComentarios();
setInterval(mostrarComentarios,5000);
function saludar() {
    alert("Hola, bienvenido a mi página web");
}

function cambiarColor() {
    let colores = ["red", "blue", "green", "yellow", "purple", "orange","black"];
    let colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
}
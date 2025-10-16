//10
function actualizarReloj() {
    const fecha = new Date();
    const horas = formatoDosDigitos(fecha.getHours());
    const minutos = formatoDosDigitos(fecha.getMinutes());
    const segundos = formatoDosDigitos(fecha.getSeconds());

    const horaActual = `${horas}:${minutos}:${segundos}`;

    document.getElementById("reloj").innerText = horaActual;
}

// Función para formatear a dos dígitos
function formatoDosDigitos(numero) {
    return numero < 10 ? `0${numero}` : numero;
}

// Actualizar el reloj cada segundo
setInterval(actualizarReloj, 1000);

// Llamar a la función para que muestre la hora inicial
actualizarReloj();

//Cambiar Color Caja
document.addEventListener("DOMContentLoaded", function() {
    var caja = document.getElementById("caja");
    var boton = document.getElementById("boton");

    boton.addEventListener("click", function() {
        var colores = ["#3498db", "#e74c3c", "#27ae60", "#f1c40f"];
        var colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
        caja.style.backgroundColor = colorAleatorio;
    });
});


let contadorClics = 0;
  
function incrementarContador() {
  contadorClics++;
  document.getElementById('contador-clics').innerText = `${contadorClics} clics`;
}


function agregarElemento() {
    const listaDinamica = document.getElementById('lista-dinamica');
    const nuevoElemento = document.createElement('li');
    nuevoElemento.innerText = 'Nuevo Elemento';
    listaDinamica.appendChild(nuevoElemento);
  }

  function cambiarTexto() {
    var elemento = document.getElementById("demo");
    elemento.innerHTML = "El texto cambio con JavaScript!";
    elemento.style.color = "green";
}



let imagenActual = 1;

function cambiarImagen(direccion) {
    imagenActual += direccion;

    if (imagenActual > 3) {
        imagenActual = 1;
    }

    if (imagenActual < 1) {
        imagenActual = 3;
    }

    document.querySelectorAll('.imagen').forEach(imagen => {
        imagen.style.display = 'none';
    });

    document.getElementById('imagen' + imagenActual).style.display = 'block';
}

// Mostrar la primera imagen al cargar la página
cambiarImagen(0);



let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  captionText.innerHTML = dots[slideIndex-1].alt;
}
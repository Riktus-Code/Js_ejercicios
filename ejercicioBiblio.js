const biblioteca = {
  libros: [
    { titulo: "El quijote", prestado: false, categoria: "Novela" },
    {
      titulo: "El señor de los anillos",
      prestado: false,
      categoria: "Ficción",
    }
  ],
  mostrarBiblio: function () {

    //obtengo la referencia al div donde se muestra
    let listaLibros = document.getElementById("listaLibros");
    
    let htmlGenerado = "";
    this.libros.forEach((l) => {
      htmlGenerado += `<li>${l.titulo}, ${l.categoria}, Prestado: ${l.prestado} </li>`;
    });
    
    listaLibros.innerHTML = htmlGenerado;


  },
  agreagarLibro: function (titulo, categoria) {
    this.libros.push({ titulo, prestado: false, categoria });
  },

  prestarLibro: function (titulo) {
    const libro = this.libros.find((l) => l.titulo === titulo);
    if (libro && !libro.prestado) {
      libro.prestado = true;
    }
  },

  devolverLibro: function (titulo) {
    const libro = this.libros.find((l) => l.titulo === titulo);

    if (libro && libro.prestado) {
      libro.prestado = false;
    }
  },

  mostrarLibrosDisponibles: function () {
    this.libros.forEach((l) => {
      if (!l.prestado) {
        console.log(`${l.titulo}, ${l.categoria}`);
      }
    });
  },

  buscarPorCategoria: function (cate) {
    return this.libros.filter((l) => l.categoria === cate);
  },
};

function init() {
  

  
  let btnAgregar = document.getElementById("btnAgregar");
  btnAgregar.addEventListener("click", function(e){

    //obtener los valores del nombre y la categoria 
    e.preventDefault();
    let titLibro = document.getElementById("nombre");
    let catLibro = document.getElementById("categoria");

    //agregarlo a la biblioteca
    let tituloLibroTxt = titLibro.value;
    let categoriaLibroTxt = catLibro.value;
    biblioteca.agreagarLibro(tituloLibroTxt,categoriaLibroTxt);
    biblioteca.mostrarBiblio();


    titLibro.value = "";
    catLibro.value = "";

  });

  let btnPrestar = document.getElementById("btnPrestar");

  btnPrestar.addEventListener("click", function (e) {
    //creacion de boton prestar el boton
    e.preventDefault();
    console.log("Estoy prestando");
    let tituloLibro = document.getElementById("nombrePrestar");

    let tituloLibroTxt = tituloLibro.value;

    biblioteca.prestarLibro(tituloLibroTxt);
    biblioteca.mostrarBiblio();

    tituloLibro.value = "";
    
  });

  let btnDevolver = document.getElementById("btnDevolver");
  //creacion de boton devolver
  btnDevolver.addEventListener("click", function (e) {
    e.preventDefault;
    let tituloLibro = document.getElementById("nombreDevolver");

    let tituloLibroTxt = tituloLibro.value;

    biblioteca.devolverLibro(tituloLibroTxt);
    biblioteca.mostrarBiblio();

    tituloLibro.value = "";


  });

  

  biblioteca.mostrarBiblio();


}

window.onload = init;

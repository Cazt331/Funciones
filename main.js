let librosLeídos = [];

function agregarLibro(título) {
  librosLeídos.push(título);
}

function mostrarLibrosLeídos() {
  if (librosLeídos.length === 0) {
    console.log("Todavía no has leído ningún libro.");
  } else {
    console.log("Libros leídos:");
    librosLeídos.forEach((libro, index) => {
      console.log(`${index + 1}. ${libro}`);
    });
  }
}

// Ejemplo para no escribir siempre el mismo libro jajaj
agregarLibro("Cien años de soledad");
agregarLibro("El Principito");
agregarLibro("Señor de los Anillos");
mostrarLibrosLeídos();

//class Perro {
  //constructor(nombre, edad) {
    //this.nombre = nombre;
    //this.edad = edad;
  //}

 // ladrar() {
   // console.log(`${this.nombre} está ladrando`);
//  }
//}

//const miPerro = new Perro("Firulais", 5);
//miPerro.ladrar(); 

class Perro {
  // Atributo de clase
  static especie = "Canino";

  constructor(nombre) {
    // Atributo de instancia
    this.nombre = nombre;
  }
}



class Gato {
  constructor(nombre) {
    this.nombre = nombre;
  }

  maullar() {
    return `${this.nombre} está maullando`;
  }
}


class Gato {
  static especie = "Felino";

  static obtenerEspecie() {
    return this.especie;
  }
}


class Banco {
  // Atributo privado con #
  #balance;

  constructor(balance) {
    this.#balance = balance;  // Atributo privado
  }

  obtenerBalance() {
    return this.#balance;
  }
}


class Animal {
  constructor(nombre) {
    this._nombre = nombre;
  }

  hacerSonido() {
    throw new Error("Subclase debe implementar este método");
  }
}

class Perro extends Animal {
  hacerSonido() {
    return `${this._nombre} está ladrando`;
  }
}

const miPerro = new Perro("Fido");
console.log(miPerro.hacerSonido()); // Fido está ladrando



class Animal {
  hacerSonido() {
    // Método vacío: espera ser sobreescrito por las subclases
  }
}

class Perro extends Animal {
  hacerSonido() {
    return "Ladrido";
  }
}

class Gato extends Animal {
  hacerSonido() {
    return "Maullido";
  }
}

function hacerSonidoAnimal(animal) {
  console.log(animal.hacerSonido());
}

const perro = new Perro();
const gato = new Gato();

hacerSonidoAnimal(perro);  // Ladrido
hacerSonidoAnimal(gato);   // Maullido

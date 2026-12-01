
/* GAME CREATOR STUDIO */

const GameCreator = {
  name: "Game Creator Studio",
  version: "1.0",

  project: {
    name: "Mi primer videojuego",
    type: "Aventura 3D"
  },

  objects: [],

  addObject(name, type) {
    this.objects.push({
      name: name,
      type: type,
      position: { x: 0, y: 0, z: 0 }
    });
    console.log("Objeto creado:", name);
  },

  deleteObject(name) {
    this.objects = this.objects.filter(
      obj => obj.name !== name
    );
  },

  showObjects() {
    console.log(this.objects);
  }
};

GameCreator.addObject("Jugador", "Personaje");
GameCreator.addObject("Suelo", "Terreno");

console.log("Game Creator Studio iniciado");
console.log(GameCreator);

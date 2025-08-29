//importación de módulos
const mongoose = require("mongoose");
const Movie = require("../models/movie");

//base de datos a cargar
const movies = [
  {
    title: "The Matrix",
    director: "Hermanas Wachowski",
    year: 1999,
    genre: "Acción",
  },
  {
    title: "The Matrix Reloaded",
    director: "Hermanas Wachowski",
    year: 2003,
    genre: "Acción",
  },
  {
    title: "Buscando a Nemo",
    director: "Andrew Stanton",
    year: 2003,
    genre: "Animación",
  },
  {
    title: "Buscando a Dory",
    director: "Andrew Stanton",
    year: 2016,
    genre: "Animación",
  },
  {
    title: "Interestelar",
    director: "Christopher Nolan",
    year: 2014,
    genre: "Ciencia ficción",
  },
  {
    title: "50 primeras citas",
    director: "Peter Segal",
    year: 2004,
    genre: "Comedia romántica",
  },
];

const movieDocuments = movies.map((movie) => new Movie(movie));

//Conectando a la base de datos para insertar los elementos
mongoose
  .connect("mongodb://localhost:27017/favorite-movies", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    const allMovies = await Movie.find();

    if (allMovies.length) {
      await Movie.collection.drop();
    }
  })
  .catch((error) => console.log(`Error eliminando datos: ${error}`))
  .then(async () => {
    await Movie.insertMany(movieDocuments);
  })
  .catch((error) => console.log(`Error creando los datos: ${error}`))
  .finally(() => mongoose.disconnect());

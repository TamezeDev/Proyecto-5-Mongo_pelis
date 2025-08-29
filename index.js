//Importando los módulos
const express = require("express");
const { connect } = require("./utils/db");
const Movie = require("./models/movie");
const movieRoutes = require('./routes/movie.routes')

//Arrancamos el server conectado a nuestra base de datos
connect();

const PORT = 3000;
const server = express();
const router = express.Router();

//establecemos los endpoints
//mostar todo el contenido
router.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (error) {
    return res.status(500).json(error);
  }
});
//filtro por id
router.get("/movies/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const movie = await Movie.findById(id);
    if (movie) {
      return res.status(200).json(movie);
    } else {
      return res.status(404).json("Película no encontrada por su id");
    }
  } catch (error) {
    return res.status(500).json(error);
  }
});
//filtro por título
router.get('/movies/title/:title', async (req,res) => {
  const {title} = req.params;
  try{
    const movieByTitle = await Movie.find({title: title});
    return res.status(200).json(movieByTitle)
  }catch(error){
    return res.status(500).json(error)
  }
})
//filtro por su género
router.get('/movies/genre/:genre', async (req,res) => {
  const {genre} = req.params;
  try{
    const movieByGenre = await Movie.find({genre: genre});
    return res.status(200).json(movieByGenre)
  }catch(error){
    return res.status(500).json(error)
  }
})
//filto según fecha de estreno
router.get('/movies/year/:year', async (req,res) => {
  const {year} = req.params;
  try{
    const movieByYear = await Movie.find({year: { $gte:year}});
    return res.status(200).json(movieByYear)
  }catch(error){
    return res.status(500).json(error)
  }
})

//Middlewares para el parseo
server.use(express.json());
server.use(express.urlencoded({ extended: false }))

//estableciendo rutas
server.use("/", router);
server.use('/movies', movieRoutes)

// Manejo de rutas no definidas (404 global)
server.use((req, res, next) => {
  const error = new Error("Ruta no encontrada");
  error.status = 404;
  next(error);
});

// Middleware global de manejo de errores
server.use((err, req, res, next) => {
  res.status(err.status || 500).json('Ha ocurrido un error inesperado');
});

//Activo el puerto de escucha
server.listen(PORT, () => {
  console.log(`Server corriendo en http://localhost:${PORT}`);
});

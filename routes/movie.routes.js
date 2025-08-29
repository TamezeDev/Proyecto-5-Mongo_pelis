//Importando módulos
const express = require("express");
const Movie = require("../models/movie");
const router = express.Router();

//coloco la ruta como raiz - Accedo mediante GET
router.get('/', async (req, res, next) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (error) {
    return next(error);
  }
});
//agregar elementos a la base de datos mediante POST
router.post('/create', async (req, res, next) => {
  try {
    const newMovie = new Movie({
      title: req.body.title,
      director: req.body.director,
      year: req.body.year,
      genre: req.body.genre,
    });
    const createdMovie = await newMovie.save();
    return res.status(201).json(createdMovie);
  } catch (error) {
    next(error);
  }
});
//Modifica datos que estan en la base de datos accediendo por si ID - mediante PUT
router.put('/edit/:id',async(req,res,next) => {
    try{
        const {id} = req.params;
        const movieModify = new Movie(req.body);
        movieModify._id = id;
        const movieUpdated = await Movie.findByIdAndUpdate(id, movieModify);
        return res.status(200).json(movieUpdated)
    }catch (error){
        return next(error)
    }
})
//Borra datos mediante el id
router.delete('/delete/:id', async ( req,res,next) => {
   try{
    const {id} = req.params;
    await Movie.findByIdAndDelete(id);
    return res.status(200).json('Elemento eliminado')
   }catch(error){
    return next(error)
   }
})

//exporto el módulo router
module.exports = router;

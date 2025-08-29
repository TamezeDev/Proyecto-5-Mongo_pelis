//importo modulo mongoose
const mongoose = require("mongoose");

//creo el esquema base
const Schema = mongoose.Schema;

const movieSchema = new Schema(
  {
    title: { type: String, required: true },
    director: { type: String, required: true },
    year: { type: Number },
    genre: { type: String, require: true },
  },
  {
    timestamps: true,
  }
);

//Exporto el modelo Movie
const Movie = mongoose.model("Movie", movieSchema);
module.exports = Movie;

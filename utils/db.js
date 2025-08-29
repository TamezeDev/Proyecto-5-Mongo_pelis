//Importación de módulos
const mongoose = require('mongoose');

//conectando la base de datos al server
const connect = async () => {
    try{
        await mongoose.connect('mongodb://localhost:27017/favorite-movies',{
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('🟢Conexión con éxito');
    }catch(error){
         console.log('🔴Conexión fallida'+ error);

}}
//Exportación de la función connect
module.exports = {connect};

// src/index.js
// Punto de entrada de la aplicacion. Levanta el servidor.

require("dotenv").config();
const app = require("./app");

// Railway pasa el puerto por la variable PORT.
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});

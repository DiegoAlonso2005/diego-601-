import "rootpath";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";
import config from "./middlewares/config.mjs";
import errorHandler from "./middlewares/error-handler.mjs";
import EstacionamientoController from "./controllers/producto.controller.mjs";

const app = express();

app.use(morgan("dev"));
app.use(cors());

// 👇 ESTO VA ANTES DE LAS RUTAS
app.use(express.json());

// (esto puedes dejarlo o quitarlo, pero no es necesario si usas JSON)
app.use(bodyParser.urlencoded({ extended: false }));

// 👇 rutas
app.use("/productos", EstacionamientoController);

// 👇 iniciar servidor
app.listen(config.PORT, function () {
  console.log("Server listening on port ", config.PORT);
});
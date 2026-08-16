import express from "express";
import router from "./routes.js";

const app = express();
const host = "localhost";
const port = 9000;

app.use(express.json());
app.use("", router);

app.listen(port, () => {
  console.log(`server berjalan pada http://${host}:${port}`);
});

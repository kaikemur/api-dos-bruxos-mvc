import express from "express";
import dotenv from "dotenv";
import animaisRoutes from "./src/routes/animaisRoutes.js"
import bruxosRoutes from "./src/routes/bruxosRoutes.js"
import pocoesRoutes from "./src/routes/pocoesRoutes.js"

const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3000;

// Rota principal GET para "/"
app.get("/", (req,res) => {
    res.send("🚀servidor funcionando")
}) 
app.use("/bruxos", bruxosRoutes);
app.use("/pocoes", pocoesRoutes);
app.use("/animais", animaisRoutes);

app.listen(serverPort, () => {
    console.log(`🦸‍♂️ Servidor rodando em http://localhost:${serverPort} 🦸‍♂️`);
});
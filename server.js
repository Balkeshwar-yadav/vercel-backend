import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get('/',(req , res)=>{
  res.render("index.ejs")
})

mongoose.connect("mongodb+srv://root:4089@cluster1.leuoiaz.mongodb.net/",{
    dbName:"todo-list"
})
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/todos", todoRoutes);

app.listen(3001, () => console.log("Server running on port 3001"));
import { app } from "./app.ts";

const PORT = 5000;

const server = app.listen(PORT, ()=>{
    console.log("server started")
})

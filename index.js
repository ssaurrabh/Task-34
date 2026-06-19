const express = require('express')
const {tasks} = require('./data/taskdata.json')

const app = express()
const PORT = 8000

app.use(express.json())

const taskRouter = require("./routes/tasklist.js")

app.get("/",(req, res)=>{
    res.status(200).json({
        success:true,
        data:tasks
    })
})

app.use("/tasks",taskRouter)

app.listen(PORT, ()=>{
    console.log(`port has been started at http://localhost:${PORT}`);
    
})

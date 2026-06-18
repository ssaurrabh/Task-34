const express = require('express')

const app = express()
const PORT = 8000

app.use(express.json())

app.get('/',(req, res)=>{
    res.status(200).send("Hello World!")
})

app.listen(PORT, ()=>{
    console.log(`port has been started at http://localhost:${PORT}`);
    
})

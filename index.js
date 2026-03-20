const express = require('express')
const app = express()

app.get('/oi', (req, res) => {
    res.json({message:"oi"})
})
app.get('/rota-felipe', (req, res) => {
    res.json({message: "felipe"})
})

app.listen(3000, ()=>{
    console.log("server ok")
})
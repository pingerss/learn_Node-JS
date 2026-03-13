// const express= require('express')
import express from 'express'
const app = express()
const hostname = 'localhost'
const port = 8017
app.get('/', function (req, res) {
    res.send('<h1> hello word </h1>')
})

app.listen(port, hostname,()=>{
    console.log(`hello i'am Pham Duc Duy , ,. i running at ${hostname}, ${port}`)
    
})
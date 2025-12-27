const express= require('express')
const {connecttoMongoDB}= require('./connection')
const URLroute =require('./routes/url')
const app= express()
app.use(express.json())

app.listen(4550, (req,res)=>{
    console.log("server started on http://localhost:4550")
})
app.use('/url', URLroute)

connecttoMongoDB('mongodb://localhost:27017/newshorturl')
.then(()=> console.log('mongoDB is connected'))



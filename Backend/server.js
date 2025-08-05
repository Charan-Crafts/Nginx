const express = require('express')


const app = express()

app.get('/',async(req ,res)=>{
    return res.status(200).json({
        success:true,
        message:"Hello this is working fine"
    })
})


app.listen(3100,()=>{
    console.log("Server is runnning")
})
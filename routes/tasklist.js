const express = require('express')
const {tasks} = require('../data/taskdata')

const router = express.Router()


router.get('/',(req,res)=>{
    res.status(200).json({
        status: true,
        data:tasks
    })
})

router.post('/', (req,res)=>{
    const {id, title, desc, status} = req.body;

    if(!title || !desc || !status){
        return res.status(400).json({
            success:false,
            message:"please provide required fields"
        })
    }
    const task = tasks.find((each)=> each.id === id)
    if(task){
        res.status(409).json({
            success:false,
            message:"Id already exists"
        })
    }

    tasks.push({id, title, desc, status})

    res.status(201).json({
        success:true,
        data:tasks
    })
})


module.exports = router;
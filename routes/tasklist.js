const express = require('express')
const {tasks} = require('../data/taskdata')
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')


const router = express.Router()


const readingData = ()=>{
    const data = fs.readFileSync(path.join(__dirname, '../data/taskdata.json'),'utf-8')
    return JSON.parse(data)
}

const writingData = (data)=>{
    fs.writeFileSync(path.join(__dirname, '../data/taskdata.json'),JSON.stringify(data, null, 2),'utf-8')
}

router.get('/',(req,res)=>{
    const dataFile = readingData()
    res.status(200).json({
        success: true,
        data:dataFile.tasks  
    })
})

router.get('/:id', (req,res)=>{
    const {id} = req.params;
    const dataFile = readingData();
    const spec = dataFile.tasks.find((each)=>each.id === id)

    if(spec){
        res.status(200).json({
            success:true,
            data: spec
        })
    }else{
        res.status(404).json({
            success:false,
            message:`Id not found for id:${id}`
        })
    }
})



router.post('/', (req,res)=>{
    const {id, title, desc, status} = req.body;
    const dataFile = readingData()
    if(!title || !desc || !status){
        return res.status(400).json({
            success:false,
            message:"please provide required fields"
        })
    }
    const task = tasks.find((each)=> each.id === id)

    const newTask = {
        id:crypto.randomUUID(),
        title, desc, status
    }

    dataFile.tasks.push(newTask)
    writingData(dataFile)

    res.status(201).json({
        success:true,
        data:newTask
    })
})


router.put('/:id', (req,res)=>{
    const {id} = req.params;
    const newUpdate = req.body;
    const dataFile = readingData();
    const userid = dataFile.tasks.findIndex((each)=>each.id === id)

    if(userid!==-1){
        dataFile.tasks[userid] = {
            ...dataFile.tasks[userid],
            ...newUpdate,
            id:dataFile.tasks[userid].id
        }

        writingData(dataFile)

        res.status(200).json({
            success:true,
            data:dataFile.tasks[userid]
        })
    }else{
        res.status(404).json({
            success:false,
            message:`${id} doesn't match`
        })
    }
})

router.delete('/:id',(req,res)=>{
    const {id} = req.params;
    const dataFile = readingData()
    const task = dataFile.tasks.some((each)=>each.id === id)
   
    
    if(task){
        dataFile.tasks = dataFile.tasks.filter((item)=>{item.id !== id})
        writingData(dataFile)

        res.status(200).json({
            success:true,
            data:"Task Deleted Successfully"
        })
    }else{
        res.status(404).json({
            success:false,
            message:`${id} not found`
        })
    }
})

module.exports = router;
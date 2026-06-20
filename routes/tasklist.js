const express = require('express')
const {tasks} = require('../data/taskdata')

const router = express.Router()


router.get('/',(req,res)=>{
    res.status(200).json({
        success: true,
        data:tasks
    })
})

router.get('/:id', (req,res)=>{
    const {id} = req.params;
    const spec = tasks.find((each)=>each.id === id)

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


router.put('/:id', (req,res)=>{
    const {id} = req.params;
    const {dataa} = req.body;
    

    const userid = tasks.find((each)=>each.id === id)

    if(userid){
        const updateData = tasks.map((item)=>{
            if(item.id === id){
                return  {
                    ...item,
                    ...dataa
                }
            }
            return item
        })
        res.status(200).json({
            success:true,
            data: updateData
        })
    }else{
        res.status(404).json({
            success:false,
            message:`${id} doesnt match`
        })
    }


})

router.delete('/:id',(req,res)=>{
    const {id} = req.params;

    const task = tasks.find((each)=>each.id === id)
   
    
    if(task){
        const updateTask = tasks.filter((item)=>item.id !== id)

        res.status(200).json({
            success:true,
            data:updateTask
        })
    }else{
        res.status(404).json({
            success:false,
            message:`${id} not found`
        })
    }
})

module.exports = router;
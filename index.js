const conn=require("./connection")
const pschema=require("./schema")
const express=require("express")
const cors=require("cors")
const app=express()
const multer=require("multer")
app.use(express.static("public"))
app.use(cors())
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"public/uploads/")
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname)

    }
})
const upload=multer({storage:storage}).single("pimage")
app.post("/",(req,resp)=>{
     upload(req,resp,(err)=>{
        if(err)
        {
            resp.send(err)
        }
        else
        {
            const data=new pschema({
                pid:req.body.pid,
                pname:req.body.pname,
                pprice:req.body.pprice,
                pcat:req.body.pcat,
                pdesc:req.body.pdesc,
                pimage:"http://localhost:4000/uploads/"+req.file.filename
            })
            data.save()
            resp.send("Data Save Sucessfully")
        }
     })
})
app.get("/",async(req,resp)=> {
    const data1=await pschema.find()
    resp.send(data1)
})
app.get("/search/:key",async(req,resp)=> {
    const data1=await pschema.find({pcat:req.params.key})
    resp.send(data1)
})
app.listen(4000)
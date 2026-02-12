//Get Status;
const User=require('../models/userModel');

exports.getStats=async(req,res)=>{
    try{
        const total=await User.countDocuments();
        const active=await User.countDocuments({status:"Active"});
        const inactive=await User.countDocuments({status:"Inactive"});
        res.json({total,active,inactive});

        console.log('status');
    }catch(error){
        res.status(500).json({message:"Error Fetch Statics",error:error.message});
    }
}

//search Users
exports.searchUsers=async(req,res)=>{
    try{
        const query=req.params.query;
        const page=parseInt(req.query.page) ||1;
        const limit=parseInt(req.query.limit) ||10;
        const skip=(page-1)*limit;
        const searchQuery={
            $or:[
               {name:{$regex:query,$options:"i"}},
                {email:{$regex:query,$options:"i"}},
                {phone:{$regex:query,$options:"i"}},
                {status:{$regex:query,$options:"i"}},
  
            ],
           
        };
        const total= await User.countDocuments(searchQuery);
        const users=await User.find(searchQuery).sort({createdAt:1}).skip(skip).limit(limit);
       res.json({
        users,
        currentPage:page,
        totalPages:Math.ceil(total/limit),
        totalUsers:total,


       })
    }catch(error){
        res.status(500).json({message:"Error Fetch Statics",error:error.message});
    }
};


//get all users
exports.getUsers=async (req,res)=>{
    try{
        const query=req.params.query;
        const page=parseInt(req.query.page) ||1;
        const limit=parseInt(req.query.limit) ||10;
        const skip=(page-1)*limit;
        const total= await User.countDocuments();
        const users=await User.find()
        .sort({createdAt:1})
        .skip(skip)
        .limit(limit);

    }catch(error){
        res.status(500).json({message:"Error Fetch Statics",error:error.message});
    }
};
exports.getUserByID=async (req,res)=>{
    try{
     const user =await User.findById(req.params.id);
     if(!user) return res.status(404).json({message:"user not found"})
     res.json(user);


    }catch(error){
        res.status(500).json({message:"Error Fetch Statics",error:error.message});
        
    }
};

//create users
exports.createUser=async(req,res)=>{
    try{
const {name,email,phone,status}=req.body;
if(!name ||!email || !phone) return res.status(400).json({
    message:"name ,email,phone are required",
});
  const existingUser=await User.findOne({email});
  if(existingUser) return res.status(400).json({meaage:"email alreday existed"});
    const  user=new user({
        name,email,phone,status:status ||"active"
    });
    await user.save();
    res.status(201);
    }catch(error){
        res.status(500).json({message:"Error Fetch Statics",error:error.message});
        
    }
   
};
//update user
exports.updateUser=async(req,res)=>{
    try{
  const {name,email,phone}=req.body;
  if(email){
    const exists=await User.find({email,_id:{$ne:req.params.id}});
    if(exists>0) {
        return res.status(400).json({message:"email alreday exist"});

    }
  }
  const user =await User.findByIdAndUpdate(req.params.id,
    {name,email,phone,status},
    {new:true,runValidators:true}
  )
  if(!user) return res.status(400).json({message:"User Not found"});


}catch(error){
        res.status(400).json({message:"Error fetching statics",error:error.message});

    }
};

//delted user
exports.deleteUser= async(req,res)=>{
    try{
         const user=await User.findByIdAndDelete(req.params.id);
         if(!user) return  res.status(404).json({message:"user not dound"});
          res.json({message:"user deleted sucessfully",sucess:true});  
    }catch(error){
        res.status(500).josn({message:"something went wrong",error:error.message});
    }
}
import User from "../models/user.model.js"
export const getUser=async(req,res)=>{
  const {userName}=req.params;
  const user=await User.findOne({userName})
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Convert Mongoose document to a plain object
  const userObj = user.toObject();
  const {hashedPassword,...detailWithoutPassword}=userObj;
  res.status(200).json(detailWithoutPassword);

}
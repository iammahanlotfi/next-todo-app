import User from "@/models/User";
import { verifyPassword } from "@/utils/auth";
import connectDB from "@/utils/connectDB";
import { authOptions } from "./auth/[...nextauth]";
import { getServerSession } from "next-auth";

export default async function handler(req , res) {

    try{
        await connectDB() ;
    }

    catch(error){ 
        res.status(500).json({status: "failed" , message : "Error in connecting to DB."});
        return;
    }
    
    const session = await getServerSession(req , res , authOptions);
    console.log(session);
    if (!session) { 
        res.status(401).json({status : "failed" , message : "You are not logged in."});
        return;
    }

    const user = await User.findOne({email: session.user.email});
    if (!user) { 
        res.status(404).json({status : "failed", message : "User doesn't exist."});
        return ;
    }

    if (req.method === "POST") { 

        const {name , lastName , password} = req.body ;
        if  (!name || !lastName || !password) {
            res.status(422).json({status : "failed" , message : "Invalid data."});
            return;
        }

        
        const isValid = await verifyPassword(password ,user.password);
        if (!isValid){
            res.status(422).json({status : "failed" , message : "password is incorrect."});
            return;
        }

        user.name = name;
        user.lastName = lastName;
        user.save();

        res.status(200).json({status: "success", data: { name, lastName, email: session.user.email }});
    }

    else if (req.method === "GET") {
        res.status(200).json({status : "success", data : {name: user.name , lastName : user.lastName , email : user.email}});
    }



}
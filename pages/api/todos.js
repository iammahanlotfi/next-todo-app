import User from "@/models/User";
import connectDB from "@/utils/connectDB";
import { getSession } from "next-auth/react";

export default async function handler(req , res) {
    try {
        await connectDB();
    }

    catch(error) {
        console.log(error) ;
        res.status(500).json({ status: "failed", message: "Error in connecting to DB." });
        return;
    }

    const session = await getSession({req});
    if (!session) { 
        res.status(401).json({status : "failed" , message :"You are not logged in."});
        return;
    } 

    const user = await User.findOne({email: session.user.email});
    if (!user) {
        res.status(404).json({status:"failed" , message : "User doesn't exsit."});
        return ; 
    }

    if (req.method === "POST") { 
        const {title , status} = req.body ; 

        if (!title || !status) { 
            res.status(422).json({ status: "failed", message: "Invaild data." });
            return;
        }

    }
    user.todos.push({title , status});
    user.save();
    
    res.status(201).json({ status: "success", message: "Todo created." });
}

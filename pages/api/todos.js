import User from "@/models/User";
import connectDB from "@/utils/connectDB";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth/[...nextauth]";
import { sortTodos } from "@/utils/sortTodos";

export default async function handler(req , res) {
    try {
        await connectDB();
    }

    catch(error) {
        console.log(error) ;
        res.status(500).json({ status: "failed", message: "Error in connecting to DB." });
        return;
    }

    const session = await getServerSession(req , res , authOptions);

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

        user.todos.push({title , status});
       await user.save();

        res.status(201).json({ status: "success", message: "Todo created." });

    }

    else if (req.method ==="GET") {
        const sortedData = sortTodos(user.todos);
        res.status(200).json({status: "success" , data : {todos: sortedData}});
    }

    else if (req.method === "PATCH") { 
        const {id , status} = req.body;
        
        if (!id || !status) { 
            res.status(422).json({status: "failed" , messgae : "Invalid data."});
            return;
        }

        const result = await  User.updateOne({"todos._id": id} , {$set : {"todos.$.status": status}});
        console.log(result);
        res.status(200).json({status : "success"});
        
    }

}

import { hashPassword } from "@/utils/auth";
import connectDB from "@/utils/connectDB";
import User from "@/models/User";

export default async function handler(req , res) {
    if (req.method !== "POST") return;
    
    try {
        await connectDB();
    }
    catch(error) {
        console.log(error) ; 
        res.status(500).json({ status: "failed", message: "Error in connecting to DB." });
        return ;
    }

    const {email , password} = req.body;

    if (!email || !password) {
        res.status(422).json({status: "failed", message: "Invalid data."});
        return;
    }

    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
        res.status(422).json({ status: "failed", message: "User exists already." });
        return
    }

    const hashedPassword = await hashPassword(password);
    const newUser = await User.create({ email: email, password: hashedPassword });

    console.log(newUser);

    res.status(201).json({ status: "success", message: "User created." });

}
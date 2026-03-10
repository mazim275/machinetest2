import asynchandler from "express-async-handler"
import user from "./models/User.js"


export const Register = asynchandler(async (req, res) => {
    const { name, age, department, email, phoneNo } = req.body;


    const newUser = await user.create({
        name,
        age,
        department,
        email,
        phoneNo

    });
    res.status(201).json({
        message: "User created",
        user: {
            id: newUser._id,
            name: newUser.name,
            age: newUser.age,
            Department: newUser.Department,
            Email: newUser.Email,
            PhoneNo:newUser.PhoneNo     
        },



    })

})


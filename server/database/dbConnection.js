import mongoose from "mongoose"

//creating database connection 
export const connect = ()=> mongoose.connect('mongodb+srv://head:head123@cluster0.z9kj76p.mongodb.net/'

).then(()=> console.log('MongoDB connected'))
.catch(error=> console.log(error));

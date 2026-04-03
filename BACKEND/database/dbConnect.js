import mongoose  from "mongoose";

 const connection = () => {
    mongoose.connect(process.env.DB_URI).then(() => console.log("db connected successfully!")).catch(err => {
        console.log("some error occurred while connecting to database");
    })
}
export default connection;


import express from "express";

const app = express();//create an express app

app.use(express.json());

//import routes
import userRouter from "./routes/user.route.js"

//declare routes
app.use("/api/v1/users", userRouter);
  //http://localhost:4000/api/v1/users/register
export default app;


//journey of a request
//comes through app.js
//sent to routes which checks the URL path and HTTP method
//then controller does the task(fetching, deleting) asked in the request
//response is sent to client/user
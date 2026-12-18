const express = require("express");
const app = express();
const weatherRouter = require("./routes/weatherRoute.js");
const { errorMiddleware } = require("./middlewares/errorMiddlewares.js");
app.use("/api/v1.0/weather", weatherRouter);//weatherRouter is imported module from weatherRoute.js - weatherRoute.js is the file.
// - router is the Express Router object created inside that file.
// - module.exports = router exports it.
// - weatherRouter receives that exported router through require()

//error handling middlewares: error is there in 1st method or 1st child. /path,function
// app.use((err, req, res, next) => {
//     console.log("error middleware:", err);
//     // console.log("error middleware:", err.message);
//     console.log("error middleware stack:", err.stack);
//     res.status(err.status || 500).json({ //error.status=429 in weatherController
//         // message: err.message

//         //to hide city_data
//         message: err.message || "something went wrong please try again after sometime"
//     });
// });
app.use(errorMiddleware);
app.listen(3000, () => {
    console.log("server started on port 3000");
});
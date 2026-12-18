const express = require("express");
const router = express.Router();
const { getWeatherData, cities, addCities } = require("../controller/weatherController.js");
const { checkAPI_key } = require("../middlewares/weatherMiddleware.js");
router.get("/cities", cities);
router.get("/", checkAPI_key, getWeatherData);
router.post("/addCities", addCities);

module.exports = router;
// "/"-> default endpoint
// router.get("/", (req, res) => {
//     res.send("whether data");
// });//api
// router.get("/", (req, res) => {
//     res.status(200).send("HELLO");
// });

// router.get("/", (req, res, next) => getWeatherData);
// module.exports = router;
//  {
//     const { api_key } = req.query//we get api key from req.query
//     if (api_key === "1234qweq45") {
//         next();
//     } else {
//         res.status(401).json({
//             message: "invalid api_key",
//         });
//     };
// },
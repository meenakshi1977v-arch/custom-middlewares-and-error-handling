const getWeatherData = (req, res) => {
    const { city, api_key } = req.query;//object destructure

    // if (api_key == "1234qweq45") {
    //     res.status(200).json({ message: "data ", cityName: city, temperture: 31, temperature_type: "celcius" });
    // } else {
    //     res.status(401).json({
    //         message: "data fetched failed due to no api key",
    //     });
    // };
    // res.send("weather data");
    res.status(200).json({
        message: "weather data fetched",
        cityNmae: city,
        temperature: "30 celcius"
    });
};

const cities = (req, res, next) => {
    try {
        res.json(city_data);
    } catch (err) {
        next(err);
        const error = {
            message: err.message,
            status: 429//if error 
        };
        // next(error);error called from ServiceWorkerRegistration.js
    };
    //we defined cities in wheatherRoute.js
};
const addCities = (req, res) => {
    // res.send("cities added");
    // res.send(city_push("hyderabad"));//error: we didnt define city_data. we handle this error using try catch.
    try {
        res.send(city_push("hyderabad"));
    } catch (error) {
        res.status(400).send("failed to add cities")
    }

};
module.exports = { getWeatherData, cities, addCities };

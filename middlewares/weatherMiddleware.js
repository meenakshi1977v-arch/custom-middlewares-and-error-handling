const checkAPI_key = (req, res, next) => {
    const { api_key } = req.query//we get api key from req.query
    if (api_key === "1234qweq45") {
        next();
    } else {
        res.status(401).json({
            message: "invalid api_key",
        });
    };

};
module.exports = { checkAPI_key };
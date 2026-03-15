const jwt = require("jsonwebtoken");

function generateToken(user) {

return jwt.sign(
{ id: user.id },
"secretkey",
{ expiresIn: "1d" }
);

}

module.exports = generateToken;
const jwt = require('jsonwebtoken');
function pass(res, req, next) {
    let token = req.header.authorization;
    jwt.verify(token, '123456', function(err, decoded) {
  console.log(decoded);
  if(!err){
    next()
  }
});
}
module.exports = pass;
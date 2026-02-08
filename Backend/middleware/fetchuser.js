const jwt = require('jsonwebtoken');

 const SECRET_TOKEN = 'SHUBHAM_sankhwar';

const fetchuser = (req, res, next)=>{
    const token = req.header('access-token');
    if(!token){
       return  res.status(401).send("Invalid Token");
    }
    try {
      const userData = jwt.verify(token, SECRET_TOKEN);
      req.user = userData;
      next();  
    } catch (error) {
        console.log(error)
       return  res.status(401).send("Invalid Token");  
    }
   
}
module.exports = fetchuser;
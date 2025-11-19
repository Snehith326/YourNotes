const jwt=require('jsonwebtoken');

// JWT Secret - In production, this should be in environment variables
const JWT_SECRET = "Harryisagoodb$oy";

const fetchuser=(req,res,next)=>{
    // Check for token in auth-token header first, then Authorization header
    let token = req.header('auth-token');
    if (!token) {
        const authHeader = req.header('Authorization');
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7); // Remove 'Bearer ' prefix
        }
    }
    
    console.log("Received token:", token);
    console.log("All headers:", req.headers);
    
    if(!token)
    {
        console.log("No token provided");
        return res.status(401).send({error:"Please authenticate using a valid token"})
    }
    try
    {
        const string=jwt.verify(token,JWT_SECRET);
        console.log("Token verified successfully:", string);
        req.user=string.user;
        next();
    }
    catch(error)
    {
        console.log("Token verification failed:", error.message);
        return res.status(401).send({error:"Please authenticate using a valid token"})
    }
}


module.exports=fetchuser;
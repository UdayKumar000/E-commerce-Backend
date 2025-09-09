import jwt from 'jsonwebtoken';
export const isLoggedIn = (req, res, next) => {
    try{
    if(req.headers['authorization'] == null){
            return res.status(401).json({ message: "please login" });
        }
    const authHeader = req.headers['authorization'];
    if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    next();
    }
}
    catch(error){
        console.log(error.message)
        return res.status(500).json({message : "Server Error"});
    }
}
import jwt from 'jsonwebtoken';
export const checkAdmin = (req, res, next) => {
    try {
        if(req.headers['authorization'] == null){
            return res.status(401).json({ message: "please login" });
        }
        const authHeader = req.headers['authorization']; //  req.get('authorization')
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1]; // Get the part after 'Bearer'
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            const role = decoded.role;
            if(role!="admin"){
                return res.status(403).json({ message: "Access denied. Admins only." });
            }
            next();
        } else {
            console.log("No token provided");
        }

    }
    catch (error) {
        console.log(error.message);
        return res.status(500).json({message: "Server Error"});
    }
}
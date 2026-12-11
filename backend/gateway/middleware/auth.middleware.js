import redis from "../../shared/redis/redis.js"


export const protect = async (req, res, next) => {
    try {

        const sessionId = req.cookies?.session;
        if (!sessionId) {
            return res.status(400).json({ message: 'Session not found' });
        }
        const session = await redis.get(`session-${sessionId}`)
        console.log("session", session)
        if (!session) {
            return res.status(400).json({ message: 'Session Expired' });
        }
        req.user = JSON.parse(session)
        next();
    } catch (error) {
        return res.status(500).json({ message: `Middleware Error ${error}` });
    }
};

// export default protect
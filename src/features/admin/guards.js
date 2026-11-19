export const requireRole = (role) => (req) => req.user && req.user.role === role;

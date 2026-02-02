import User from './user.model.js';
import Otp from './otp.model.js';

// User ↔ OTP
Otp.belongsTo(User, { foreignKey: 'userId', as: 'user', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
User.hasMany(Otp, { foreignKey: 'userId', as: 'otps' });

export { User, Otp };

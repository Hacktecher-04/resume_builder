const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const authSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, unique: true, sparse: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  profilePicture: { type: String, default: "https://image.com/image.jpg" },
  verified: { type: Boolean, default: false },
  githubUrl: { type: String },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  googleId: { type: String, sparse: true },
}, {
  timestamps: true
});

// ✅ Username auto-generate if missing
authSchema.pre('save', async function (next) {
  // Password hash
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }

  // Username auto-generate only on create
  if (!this.username) {
    let baseUsername = this.name.replace(/\s+/g, '').toLowerCase();
    let randomNumber = Math.floor(1000 + Math.random() * 9000); // 4 digit random
    let newUsername = `${baseUsername}${randomNumber}`;

    // Ensure unique username
    const Auth = mongoose.model('Auth', authSchema);
    while (await Auth.findOne({ username: newUsername })) {
      randomNumber = Math.floor(1000 + Math.random() * 9000);
      newUsername = `${baseUsername}${randomNumber}`;
    }

    this.username = newUsername;
  }

  next();
});

// Compare password method
authSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const Auth = mongoose.model('Auth', authSchema);

module.exports = Auth;

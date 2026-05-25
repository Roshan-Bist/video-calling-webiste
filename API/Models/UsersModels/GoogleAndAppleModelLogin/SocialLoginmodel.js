const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: { type: String, unique: true },
  googleId: String,
  appleId: String,
  displayName: String,
  // Add other fields as needed
});

module.exports = mongoose.model('User', userSchema);

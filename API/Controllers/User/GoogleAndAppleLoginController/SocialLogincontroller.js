const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const AppleStrategy = require('passport-apple').Strategy;
const User = require('../../../Models/UsersModels/userModel');

// Configure Google Strategy
passport.use(new GoogleStrategy({
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const existingUser = await User.findOne({ googleId: profile.id });
      if (existingUser) {
        return done(null, existingUser);
      }
      const user = new User({
        googleId: profile.id,
        email: profile.emails[0].value,
        displayName: profile.displayName,
      });
      await user.save();
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// Configure Apple Strategy
passport.use(new AppleStrategy({
    clientID: APPLE_CLIENT_ID,
    teamID: APPLE_TEAM_ID,
    keyID: APPLE_KEY_ID,
    privateKeyLocation: APPLE_PRIVATE_KEY_PATH,
    callbackURL: '/auth/apple/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const existingUser = await User.findOne({ appleId: profile.id });
      if (existingUser) {
        return done(null, existingUser);
      }
      const user = new User({
        appleId: profile.id,
        email: profile.emails[0].value,
        displayName: profile.displayName,
      });
      await user.save();
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// Authenticate with Google
exports.googleAuth = passport.authenticate('google', {
  scope: ['profile', 'email']
});

// Authenticate with Apple
exports.appleAuth = passport.authenticate('apple', {
  scope: ['name', 'email']
});

// Handle Google and Apple callbacks
exports.authCallback = (req, res, next) => {
  passport.authenticate(['google', 'apple'], (err, user) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.redirect('/login');
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      res.redirect('/user/dashboard');
    });
  })(req, res, next);
};

// Logout
exports.logout = (req, res) => {
  req.logout();
  res.redirect('/');
};
//unlink the google and apple account
exports.unlinkGoogle = async(req,res) =>{
  try{
    const user = req.user; // Assuming you're using passport and have the user object available in the request
    user.googleId = null; // Unlink Google account by setting googleId to null
    await user.save();
    return res.redirect('/user/settings'); // Redirect to the user settings page or any other relevant page
} catch (err) {
  // Handle error
    console.error(err);
    return res.redirect('/user/settings'); // Redirect to the user settings page with an error message
  }
}
exports.unlinkApple = async(req,res) =>{
  try {
    const user = req.user; // Assuming you're using passport and have the user object available in the request
    user.appleId = null; // Unlink Apple account by setting appleId to null
    await user.save();
    res.redirect('/user/settings'); // Redirect to the user settings page or any other relevant page
  } catch (error){
      console.log(error);
      return res.redirect('/user/settings');
  }
}
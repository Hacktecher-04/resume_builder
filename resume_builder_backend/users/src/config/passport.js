import passport from "passport";
import GoogleStrategy  from "passport-google-oauth20";
import User from "../models/auth.model.js";

GoogleStrategy.Strategy

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_REDIRECT_URI,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0]?.value;
        const picture = profile.photos[0]?.value;

        let user = await User.findOne({ googleId: profile.id });

        if (!user) {
          user = await User.findOne({ email });

          if (user) {
            user.googleId = profile.id;
            user.profilePicture = picture; 
            await user.save();
          } else {
            // 🔹 Create new user
            user = await User.create({
              googleId: profile.id,
              name: profile.displayName,
              email,
              profilePicture: picture,
            });
          }
        } else {
          if (user.profilePicture !== picture) {
            user.profilePicture = picture;
            await user.save();
          }
        }

        done(null, user);
      } catch (err) {
        console.error("Google Auth Error:", err);
        done(err, null);
      }
    }
  )
);

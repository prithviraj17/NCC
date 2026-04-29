const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
const Admin = require('../models/Admin');

module.exports = function (passport) {
    passport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                callbackURL: '/api/auth/google/callback',
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    // Check if email ends with @gct.ac.in
                    const email = profile.emails[0].value;

                    // Verify email domain
                    if (!email.endsWith('@gct.ac.in')) {
                        return done(null, false, { message: 'Access restricted to @gct.ac.in domain' });
                    }

                    // Check if user exists in Admin collection
                    const adminRecord = await Admin.findOne({
                        email: email.toLowerCase(),
                        isActive: true
                    });

                    if (!adminRecord) {
                        return done(null, false, { message: 'Access denied. Contact administrator.' });
                    }

                    // Check if user already exists
                    let user = await User.findOne({ googleId: profile.id });

                    if (user) {
                        // Update existing user
                        user.name = profile.displayName;
                        user.email = email;
                        user.picture = profile.photos[0].value;
                        await user.save();
                    } else {
                        // Create new user
                        user = await User.create({
                            googleId: profile.id,
                            email: email,
                            name: profile.displayName,
                            picture: profile.photos[0].value,
                            role: adminRecord.role // Assign role from admin record
                        });
                    }

                    return done(null, user);
                } catch (error) {
                    console.error('Passport Google Strategy Error:', error);
                    return done(error, null);
                }
            }
        )
    );

    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user);
        } catch (error) {
            done(error, null);
        }
    });
};
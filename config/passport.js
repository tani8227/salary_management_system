import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import User from "../model/user.model.js";
import Emply from "../model/employ.model.js";
import bcrypt from 'bcrypt';

passport.use(new LocalStrategy(
    {
        usernameField: 'email',
        passwordField: 'password',
        passReqToCallback: true,
    },
    async function (req, email, password, done) {
        let user = {}
        if (req.body && req.body.role == 'employee') {
            user = await Emply.findOne(
                {
                    where: {
                        email: req.body.email
                    }
                });
        } else {
            user = await User.findOne(
                {
                    where: {
                        email: req.body.email
                    }
                });
        }
        if (!user) {
            return done(null, false);
        } else {
            if (user && email != user.email) {
                return done(null, false);
            }
            else {
                const match = await bcrypt.compare(password, user.password);
                if (match) {
                    return done(null, user);
                }
                else {
                    return done(null, false);
                }
            }
        }
    }));


passport.serializeUser(function (user, done) {
    return done(null, {
        id: user.id,
        role: user.role
    });
});


passport.deserializeUser(async function (userObj, done) {
    let user = {};
    if (userObj && userObj.role == 'admin') {
        user = await User.findOne({
            where:
            {
                id: userObj.id
            }
        });
    } else {
        user = await Emply.findOne({
            where:
            {
                id: userObj.id
            }
        });
    }
    if (user) {
        return done(null, user);
    } else {
        return done(null, false);
    }
});


passport.checkAuthentication = function (req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    } else {
        return res.redirect('/api/v1/admin/sign_in');
    }
}


passport.setAuthenticatedUser = function (req, res, next) {
    if (req.isAuthenticated()) {
        res.locals.user = req.user;
    }
    next();
}



export default passport;

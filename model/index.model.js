import { sequelize } from "../config/db.js";
import Emply from "./employ.model.js";
import Slry from "./salary.model.js";
import User from "./user.model.js";
import Leave from "./leave.model.js";
import Attendence from "./attendence.model.js";



const db = {};
db.sequelize = sequelize;
db.User = User;
db.Emply = Emply;
db.Slry = Slry;
db.Leave = Leave;
db.Attendence = Attendence;



// emply to salary relation 
db.Emply.hasMany(db.Slry, { foreignKey: 'emplyId' });
db.Slry.belongsTo(db.Emply, { foreignKey: 'emplyId' });

// emply to leave relation 
db.Emply.hasMany(db.Leave, { foreignKey: 'emplyId' });
db.Leave.belongsTo(db.Emply, { foreignKey: 'emplyId' });

// emply to attendence relation 
db.Emply.hasMany(db.Attendence, { foreignKey: 'emplyId' });
db.Attendence.belongsTo(db.Emply, { foreignKey: 'emplyId' });



db.sequelize.sync(() => {
    console.log("re-sync");
});


export default db;


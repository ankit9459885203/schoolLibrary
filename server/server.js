
const dotenv = require("dotenv");
dotenv.config();

const app = require("./app"); // in app.js we created the app and now will run  it here on server.js
const db = require("./models");   



  //  Server_____________________________________________________________________________ 
  const PORT = process.env.PORT || 3000 ;
  

  // database_+ server start--_________________________________________________
  db.sequelize.authenticate()
    .then(() => {
      console.log("Database connected");
  
     
      //     if (process.env.NODE_ENV === "development") {     // DROP all exiting table and create new
      //   db.sequelize.sync({ force: true });
      // }

         // if (process.env.NODE_ENV === "development") {      // add new table  but also can change the curretnly existing table
      //   db.sequelize.sync({ alter: true });
      // }
  
  
       if (process.env.NODE_ENV === "development") {          // add only new table 
          db.sequelize.sync({alter: false });
       }
  //______________________________________________________________________________________
       app.listen(PORT, () => {  
      console.log(`Server running on http://localhost:${PORT}`);
    });
    })
    .catch((err) => {
      console.error(" DB connection failed:", err);
    });

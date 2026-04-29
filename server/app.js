

const express = require('express');
const cors = require('cors');

//subadmin routes imports
const authRoutes = require("./routes/adminRoutes/authRoutes");
const userRoutes = require("./routes/adminRoutes/userRoutes");
const bookRoutes = require("./routes/adminRoutes/bookRoutes");
const cmsRoutes = require("./routes/adminRoutes/cmsRoutes");

//subadmin routes imports
const authRoutesS = require("./routes/subadminRoutes/authRoutes");
const userRoutesS = require("./routes/subadminRoutes/userRoutes");
const bookRoutesS = require("./routes/subadminRoutes/bookRoutes");
const cmsRoutesS = require("./routes/subadminRoutes/cmsRoutes");


const fileUpload = require("express-fileupload");
const app = express();

// Middleware
app.use(express.json());     // parses API JSON bodies. given by client in req.body
app.use(express.urlencoded({ extended: true })); //parses HTML coming from front end
app.use(fileUpload({ useTempFiles: true}));  // file uploader middleware
app.use("/images", express.static("public/images")); // middleware to access the above uploaded file.
app.use(cors());

// route test 
app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working "
  });
});



// admin routes 
app.use("/admin", authRoutes);
app.use("/admin", userRoutes);
app.use("/admin", bookRoutes);
app.use("/admin", cmsRoutes);


// subadmin routes 
app.use("/subadmin/auth", authRoutesS);
app.use("/subadmin/users", userRoutesS);
app.use("/subadmin/books", bookRoutesS);
app.use("/subadmin/cms", cmsRoutesS);


module.exports = app;
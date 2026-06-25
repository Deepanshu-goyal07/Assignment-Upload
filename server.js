const express = require("express");
const path = require("path");
const os = require("os");
const assignmentRoutes = require("./routes/assignmentRoutes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(os.tmpdir()));
app.use(assignmentRoutes);

// Export app for Vercel
module.exports = app;

// Listen locally if run directly
if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server Running On Port 3000");
    });
}
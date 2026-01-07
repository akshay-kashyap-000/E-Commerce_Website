import app from "./app.js";
import connectDb from "./src/config/db.js";

const PORT = process.env.PORT || 3000;

connectDb().then(() => {
    app.listen(PORT, (err) => {
        if (err) {
            console.log(`error while starting the server`);
            process.exit(1)
        } else console.log(`Server is running at port ${PORT}`);
    })
})
    .catch((err) => {
        console.log(`Error while connecting to database`);
        console.log(err);
    });





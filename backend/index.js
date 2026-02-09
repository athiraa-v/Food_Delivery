const express=require('express')
const cors = require('cors');
const dotenv = require('dotenv');
const connectCloudinary = require('./Config/Cloudinary');
const mongoDB = require('./Config/mongodb');

dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();

connectCloudinary();
mongoDB();

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3002"],
    credentials: true,
  })
);


app.listen(PORT, () => {
  console.log(`✅ Server connected on port ${PORT}`);
});

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const History = require('./models/FormData'); 


dotenv.config();

const app = express();


app.use(express.json());
app.use(cors());


mongoose
  .connect(
    process.env.MONGO_URI ||
      'mongodb+srv://iamankitadas2021:Tupur020805@cluster0.kauwi0w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));


app.get('/history', async (req, res) => {
  try {
    const history = await History.find();
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.post('/history', async (req, res) => {
  const { expression, result } = req.body;
  if (!expression || expression.trim() === "") {
    return res.status(400).json({ message: "Expression is required" });
  }

  const historyItem = new History({ expression, result });
  try {
    const newHistoryItem = await historyItem.save();
    res.status(201).json(newHistoryItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


app.delete('/history', async (req, res) => {
  try {
    await History.deleteMany({});
    res.json({ message: 'All history cleared' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.listen(3001, () => {
  console.log("Server listening on http://127.0.0.1:3001/");
});
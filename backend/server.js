require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

const APP_ID = process.env.APP_ID;
const APP_KEY = process.env.APP_KEY;

// Internship Search Route
app.get("/api/internships", async (req, res) => {

  const skill = req.query.skill || "developer";

  try {

    const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${APP_ID}&app_key=${APP_KEY}&what=${skill}%20intern&results_per_page=20`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.results) {
      return res.json([]);
    }

    const internships = data.results.map(job => ({
      title: job.title,
      company: job.company.display_name,
      location: job.location.display_name,
      description: job.description?.slice(0, 150) + "...",
      applyLink: job.redirect_url
    }));

    res.json(internships);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching internships" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

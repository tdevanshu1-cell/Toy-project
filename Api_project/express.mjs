import express from "express";
import { movies } from "./data.mjs";

const app = express();
const isAdmin = false;

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});


app.use("/movies/:id", (req, res, next) => {
  if (!isAdmin) {
    return res.status(403).json({
      message: "Access denied: Admins only",
    });
  }
  next();
});

app.get("/movies/:id", (req, res) => {
  const source = req.params.id;
  const data = movies.find((p) => p.id == source);
  res.json(data);

  if (data == "") {
  }
  return {
    message: "Movie not found",
  };
});

app.get("/movies", (req, res) => {
  const rating = req.query.rating;
  const search = req.query.search;
  const genre = req.query.genre;
  let data = movies;

  if (rating) {
    data = data.filter((p) => p.rating == rating);
  }
  if (search) {
    data = data.filter((p) => p.title.toLowerCase() == search.toLowerCase());
  }
  if (genre) {
    data = data.filter((p) => p.genre.toLowerCase() == genre.toLowerCase());
  }
  res.json(data);
});

app.post("/movies", (req, res) => {
  movies.push(req.body);
  res.status(201).json({
    message: "Movie created successfully",
    movie: req.body,
  });
});

app.patch("/movies/:id", (req, res) => {
  const id = req.params.id;
  const movie = movies.find((p) => p.id == id);

  Object.assign(movie, req.body);

  if (movie) {
    return res.status(201).json({
      message: "Movie updated successfully",
      movie: movie,
    });
  }

  if (!movie) {
    return res.status(404).json({
      message: "Movie not found",
    });
  }
});

app.put("/movies/:id", (req, res) => {
  const id = req.params.id;
  const movie = movies.find((p) => p.id == id);

  Object.assign(movie, req.body);

  if (movie) {
    return res.status(201).json({
      message: "Movie updated successfully",
      movie: movie,
    });
  }

  if (!movie) {
    return res.status(404).json({
      message: "Movie not found",
    });
  }
});

app.delete("/movies/:id", (req, res) => {
  const id = req.params.id;
  const data = movies.splice(id, 1);

  if (data) {
    return res.status(201).json({
      message: "Movie deleted successfully",
      movie: data,
    });
  } else {
    return res.status(404).json({
      message: "Movie not found",
    });
  }
});

app.get("/", (req, res) => {
  res.send("Movie API is running");
});

app.listen(3000, () => {
  console.log("listening");
});

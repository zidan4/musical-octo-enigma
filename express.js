import express from "express";

const app = express();

app.get( "/", (req, res) => {
  console.log("hello, friend")
  res.status(201).send("Welcome")
})

app.get( "users", (req, res) => {
  res.send(users)
})

const port = process.env.PORT || 3000;

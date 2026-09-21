# Tournament of Power

A small browser-based tournament tracker built for friends who want to play Tekken 8 in a friendly competition format.

## About the project

This app was created as a lightweight way to manage a mini tournament among friends. Instead of keeping track of wins manually on paper or in notes, users can enter match winners directly in the browser and the app calculates the standings automatically.

It is designed for casual local tournaments, especially when a group of players wants to compete in a round-robin style setup and quickly see who is leading.

## What it does

- displays a list of scheduled matches
- lets the user choose the winner for each match
- updates the scoreboard automatically
- calculates who has the most wins
- shows the current results and semifinal matchups after all matches are finished

## Example use case

A group of friends plays Tekken 8 together and wants a simple tournament structure. Each match is recorded in the app, and the rankings update live as winners are selected. This makes the tournament easier to follow and keeps the progression organized.

## Project structure

```text
Tournament_of_Power/
├── index.html
├── style.css
├── script.js
├── README.md
```

## How to run

1. Open the project folder in a browser.
2. Open `index.html` directly in a browser, or use a local preview extension such as Live Server in VS Code.
3. Select match winners to update the tournament results.

## Notes

- This project is best suited for casual local use.
- The player list and match list are currently defined in `script.js`.
- If you want to run a different tournament, you can edit the player names and match schedule there.

## Future improvements

- add player input form for custom names
- support single-elimination brackets
- add knockout rounds and final match tracking
- add local storage so results persist after refresh

## Purpose

This project was made to bring friends together around a Tekken 8 tournament in a simple, fun, and easy-to-track format.

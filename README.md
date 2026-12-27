# Rock Paper Scissors

A lightweight, browser-based Rock Paper Scissors game. Play against the computer, track the score, and review your most recent rounds.

## Features

- Play with on-screen buttons or the **R**, **P**, and **S** keys.
- Random computer moves and animated round reveals.
- Separate player, computer, and draw scores.
- A history of the five most recent rounds.
- Reset the scores and round history at any time.
- Responsive layout, keyboard access, and reduced-motion support.
- No dependencies, build step, or installation required.

## Getting started

### Play locally

1. Clone the repository:

   ```bash
   git clone https://github.com/junaidayman/rock-paper-scissors-game.git
   cd rock-paper-scissors-game
   ```

2. Open `index.html` in a modern web browser.

You can also serve the project with any static web server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## How to play

Choose **Rock**, **Paper**, or **Scissors**. The computer picks a move at random, and the winner is decided by the standard rules:

- Rock beats scissors.
- Scissors beat paper.
- Paper beats rock.
- Matching moves are a draw.

The scoreboard updates after each round. Select **Reset game** to clear the scores and recent-round history.

## Controls

| Action | Control |
| --- | --- |
| Play Rock | Click **Rock** or press `R` |
| Play Paper | Click **Paper** or press `P` |
| Play Scissors | Click **Scissors** or press `S` |
| Clear the game | Click **Reset game** |

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Game markup and accessible controls |
| `style.css` | Layout, responsive styling, and animations |
| `main.js` | Game rules, score, round history, and keyboard controls |
| `favicon.svg` | Browser tab icon |

## Built with

- HTML
- CSS
- Vanilla JavaScript

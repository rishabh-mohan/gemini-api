# gemini.api

Allows you to use a Gemini Enterprise account as if it were an API of its own

## The Problem

Purdue's Gemini Enterprise accounts block all of Google's API Studio for student-tier accounts to view.
I wanted to use Argon for my personal projects without dealing with the website UI.

## How It Works

The program allows you to run a JavaScript program with arguments, sending a prompt and desired model, and receiving a valid and complete response.

![System diagram](FLOWCHART.png)

## Tech Stack

- **Language:** JavaScript
- **Libraries:** Playwright
- **External tools:** Chromium

## Setup

```bash
git clone https://github.com/rishabh-mohan/gemini-api
cd gemini-api
npm install
npx playwright install chromium
node gemini-api.js
```

## Usage

```bash
node gemini-api.js #opens the browser w/ GE inside, needs you to log in.
model Gemini 4 Neon #default is Auto, also accepts Gemini 4 Hydrogen, Claude Sonnet 5.5, etc. Needs exact names.
prompt Hi there! How's it going? #anything put after "prompt" gets sent to Gemini.
```

## Roadmap

* Get browser to open to vertexai gemini chat [done]
* Accept user prompt and store for later [done]
* Detect login page vs gemini page, prevent pasting [done]
* paste text into new chat button [done]
* detect response [done]
* scrape text from response [done] 
-- not in MVP [done]
* select model for prompting [done]
* attach files
* scrape file responses
* make browser headless


## video
https://youtu.be/eqKqKUWdV5M

## Author
Rishabh Mohan, github.com/rishabh-mohan/

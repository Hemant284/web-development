# Submission of APIs and Endpoints

Six standalone Assignment 10 demos. Every question has its own `db.json` and uses only that file's JSON Server instance.

## Setup

From this directory, install the development dependency once:

```sh
npm install
```

In separate terminals, start the matching API server:

```sh
npm run api:q1   # assignment/q1/db.json on port 3001
npm run api:q2   # assignment/q2/db.json on port 3002
npm run api:q3   # assignment/q3/db.json on port 3003
npm run api:q4   # assignment/q4/db.json on port 3004
npm run api:q5   # assignment/q5/db.json on port 3005
npm run api:q6   # assignment/q6/db.json on port 3006
```

Open `assignment/index.html` through a local static web server and choose a question. For example, from this directory run `python -m http.server 5500`, then visit `http://localhost:5500/assignment/index.html`. jQuery and Axios are loaded from their CDNs. Each API server can run independently; do not use one question's database for another question.

# Authentication App

A small Express application with signup and login forms. User credentials are stored in MongoDB, and passwords are hashed with bcrypt.

## Requirements

- Node.js and npm
- MongoDB running locally on `mongodb://localhost:27017`

The app connects to the `authentication` database.

## Run locally

```sh
npm install
npm run dev
```

Open [http://localhost:8880](http://localhost:8880).

## Routes

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Show the login form |
| POST | `/login` | Check the submitted credentials |
| GET | `/signup` | Show the signup form |
| POST | `/signup` | Create an account |

Successful signup or login renders a welcome page. Signup rejects usernames that already exist; passwords are stored as bcrypt hashes.

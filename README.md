# CoWorkoholics

**Room booking for a real client, on the floor plan of the building.**

CODE4JOBS · January 2022 · In a group, with [Alexander Uriarte Moreno](https://www.linkedin.com/in/alexander-uriarte-moreno/) and [Jon Herrera](https://www.linkedin.com/in/web-developer-desarrollo-jon-herrera/) · React, Node.js, Prisma, SQLite · In Spanish, Basque and English

![The floor plan, with the free rooms in one colour and the busy ones in another](.github/cover.webp)

## The client

This was not a made-up exercise: the bootcamp gave it to us with a real client, a shared workspace that wanted its rooms to be booked
online.

## Booking on the floor plan

Instead of a list of rooms, you start from the plan of the building. Press a room and you see its free slots in the calendar.

The part you cannot see is the one that matters most: two people can press “book” on the same room at once. The server checks that
the slot is still free right when it saves, and only one gets in.

## Try it

You only need [Docker](https://docs.docker.com/get-started/get-docker/): Docker Desktop on Windows and macOS, or Docker Engine on Linux.

```bash
git clone https://github.com/enekomb/CoWorkoholics.git
cd CoWorkoholics
docker compose up
```

The first time it takes a few minutes. Then open <http://localhost:8080> and sign in with any name and email: there is no password. `docker compose down -v` deletes everything.

Is port 8080 busy? `PORT=9090 docker compose up`. It is made to try it on your computer: before putting it on the internet, limit the
requests that each visitor can make.

## How overlaps are prevented

Two meetings in the same room clash when each one starts before the other ends:

```js
{ roomId, start: { lt: end }, end: { gt: start } }
```

A meeting that starts exactly when another ends does not clash. Bookings are processed one at a time, so checking that the
slot is free and saving it work as a single step. This holds for one API process; with several, the rule would have to
move into the database.

## Without Docker

Needs Node.js 20 or later. On Windows, write it in [WSL](https://learn.microsoft.com/windows/wsl/install) or in Git Bash.

```bash
npm run install-all
cp api/.env.example api/.env      # then set COOKIE_SECRET: openssl rand -hex 32
npm run db:init
npm run dev                       # client on :3000, API on :5000
```

Rooms and sample meetings are created when the API starts.

```bash
cd api && npm test                # booking rules and the whole API, on a temporary database
```

## API

| Method              | Path                |                                   |
| ------------------- | ------------------- | --------------------------------- |
| GET                 | `/rooms`            | List rooms                        |
| GET · POST · DELETE | `/users/session`    | Current user · sign in · sign out |
| GET                 | `/events?from=&to=` | Meetings in a period (signed in)  |
| POST                | `/events`           | Book a room (signed in)           |
| DELETE              | `/events/:id`       | Cancel a booking (organiser only) |

## The code

```
api/
  source/     server: bookings, sessions and the rules of the office hours
  prisma/     database
  test/       tests of the rules and of the whole API
client/src/   the plan, the calendar and the texts in the three languages
docker/       how the containers start
```

## Pictures

The illustration of the home page was drawn for this project. The [photo](https://commons.wikimedia.org/wiki/File:Plant_in_a_coworking_space_(Unsplash).jpg) is by Dan Gold, with the CC0 licence.

---

Since the bootcamp I have gone over it with the help of AI (Claude Code).

[ISC](LICENSE) · Eneko Muñoz Bordona, with Alexander Uriarte Moreno and Jon Herrera

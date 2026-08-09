# tattoosystem

Tattoo home-based management system (Express + EJS + MongoDB).

## Setup

```bash
npm install
```

Create a `.env` file:

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/tattoo
JWT_SECRET=your-secret
```

Start MongoDB, then run:

```bash
npm run dev
```

## Accounts

Clients register at `/register`. Admin and artist accounts are created from the CLI:

```bash
npm run create-user -- --role admin --fullname "Studio Admin" --username admin --email admin@totats.com --password secret123
npm run create-user -- --role artist --fullname "Artist Name" --username artist1 --email artist1@totats.com --password secret123
```

## Pages

| Path | Role | Description |
| --- | --- | --- |
| `/` | public | Landing page |
| `/login`, `/register` | public | Authentication |
| `/dashboard` | client | Book appointments and see their status |
| `/admin/dashboard` | admin | Live appointment list, stats, status and artist updates |
| `/designs`, `/inventory` | logged in | Designs and inventory stored in MongoDB |

## Appointment API

| Method | Path | Role | Description |
| --- | --- | --- | --- |
| `GET` | `/api/appointments` | client | Own appointments |
| `GET` | `/api/appointments/artists` | client | Artists available for booking |
| `POST` | `/api/appointments` | client | Book (multipart, optional `reference` photo) |
| `PATCH` | `/api/appointments/:id/cancel` | client | Cancel own appointment |
| `GET` | `/admin/api/appointments` | admin | All appointments + dashboard stats |
| `PATCH` | `/admin/api/appointments/:id/status` | admin | Update status |
| `PATCH` | `/admin/api/appointments/:id/artist` | admin | Assign artist |
| `DELETE` | `/admin/api/appointments/:id` | admin | Delete appointment |

The admin dashboard refreshes every 10 seconds, so an appointment booked by a client shows up there without reloading the page.

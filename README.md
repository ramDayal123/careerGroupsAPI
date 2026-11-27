# careerGroupsAPI
create api  

## Render deployment

- Create a Render **Web Service** for this repository.
- Set the build command to `npm install` and the start command to `npm start`.
- Add `MONGO_URI` in the Render service's environment settings, using your MongoDB Atlas connection string. Do not use a localhost MongoDB address on Render.
- Render supplies `PORT` automatically. For local development, create an untracked `.env` file containing `MONGO_URI=<your-local-or-Atlas-connection-string>`.

## Courses API

Course records contain the diploma card fields: `badge`, `code`, `title`,
`description`, `price`, `duration`, and `detail`. `price` is a required,
non-negative number.

- `GET /api/courses` — list courses
- `GET /api/courses/:id` — get a course
- `POST /api/courses` — create a course
- `PUT /api/courses/:id` — update one or more provided fields
- `DELETE /api/courses/:id` — delete a course

Example request body:

```json
{
  "badge": "Popular Diploma",
  "code": "ADCA",
  "title": "Advanced Diploma in Computer Applications",
  "description": "Computer fundamentals, office tools, accounting, designing and other application skills.",
  "price": 12000,
  "duration": "12 Months*",
  "detail": "Check eligibility"
}
```

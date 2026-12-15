# careerGroupsAPI
create api  

## Render deployment

- Create a Render **Web Service** for this repository.
- Set the build command to `npm install` and the start command to `npm start`.
- Add `MONGO_URI` in the Render service's environment settings, using your MongoDB Atlas connection string. Do not use a localhost MongoDB address on Render.
- Render supplies `PORT` automatically. For local development, create an untracked `.env` file containing `MONGO_URI=<your-local-or-Atlas-connection-string>`.

## Admin login

`POST /api/admin/login` sets an `adminToken` HTTP-only cookie after successful login. Configure `JWT_SECRET` as a strong, private signing secret in the deployment environment. The token and cookie expire after one day.

`GET /api/admin/verify` checks that cookie and returns whether the admin session is valid. The API allows credentialed browser requests from `https://careergroups.in` and its subdomains. Add any other trusted frontend origins as a comma-separated `CORS_ORIGINS` value. Browser clients must send both login and verification requests with credentials enabled (for example, `credentials: "include"`).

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

## Testimonials API

Testimonials contain the learner card fields: `name`, `course`, `quote`,
`image`, `rating` (1-5), `isVerified`, and `isActive`. The image should be a
URL or other image reference. `rating` defaults to 5, `isVerified` to `false`,
and `isActive` to `true`.

- `GET /api/testimonials` — list testimonials
- `GET /api/testimonials/:id` — get a testimonial
- `POST /api/testimonials` — create a testimonial
- `PUT /api/testimonials/:id` — update provided fields
- `DELETE /api/testimonials/:id` — delete a testimonial

Example request body:

```json
{
  "name": "Priya Sharma",
  "course": "Basic Computer Learner",
  "quote": "The step-by-step approach made learning computer basics feel much more manageable. I could practise each topic as I learned it.",
  "image": "https://example.com/images/priya-sharma.jpg",
  "rating": 5,
  "isVerified": true,
  "isActive": true
}
```

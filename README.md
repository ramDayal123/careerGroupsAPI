# careerGroupsAPI
create api  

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

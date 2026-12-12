# Osumare real estate landing page and task API

This repository combines the Osumare real estate marketing landing page with the Express task API. The API serves the frontend and the page submits its contact form to the same server.

## Requirements covered

- Responsive landing page based on the supplied Real Estate reference, with the provided local images and icons.
- Semantic page sections, keyboard focus styles, reduced-motion support, lazy-loaded below-the-fold images, and an accessible contact form.
- In-memory task CRUD API with required-field validation, appropriate HTTP status codes, and JSON error handling.
- Contact form endpoint with server-side validation.

## Run locally

Requires Node.js 18 or newer.

```sh
cd "Osumare backend"
npm install
npm start
```

Open <http://localhost:3000>. The API and page share this origin. Set `PORT` in the environment to use a different port. Run `npm run dev` while editing the backend.

## API reference

All request and response bodies use JSON. Tasks and contact submissions are stored in memory and are cleared when the server restarts.

### Create a task

`POST /tasks`

```json
{
  "title": "Prepare property campaign",
  "description": "Review the new launch brief"
}
```

Returns `201 Created` with the created task. Both fields must be non-empty strings; otherwise the API returns `400 Bad Request`.

### List tasks

`GET /tasks`

Returns the complete in-memory task list with `message`, `totalTasks`, and `tasks` fields.

### Retrieve, update, and delete a task

- `GET /tasks/:id` returns `200 OK`, or `400` for an invalid ID and `404` when no task exists.
- `PUT /tasks/:id` accepts the same JSON fields as create and returns `200 OK` after updating.
- `DELETE /tasks/:id` returns `200 OK` with the removed task.

```sh
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated campaign","description":"Approve the launch plan"}'
curl http://localhost:3000/tasks/1
curl -X DELETE http://localhost:3000/tasks/1
```

Unknown task routes return `404`. Malformed JSON returns `400`; oversized bodies return `413`; unexpected errors return `500` with a concise JSON message.

### Contact form

The landing page posts `name`, `phone`, `email`, and `message` to `POST /api/contact`. The server validates these fields and returns `201` on receipt or `400` when they are invalid. Submissions are held in memory; configure durable storage and a notification channel before using this as a production lead system.

`GET /api/health` returns `{ "status": "ok" }` for a simple availability check.

## Implementation notes

Tasks use a monotonically increasing integer ID and an in-memory array, which keeps each CRUD operation straightforward and meets the assignment's no-database requirement. The frontend uses native HTML and CSS for the responsive layout and native `<details>` controls for the FAQ. Express serves the static page and API from one origin, so the form needs no cross-origin configuration.

## Assignment scope

The backend and frontend assignment files describe separate evaluation requirements. The supplied Real Estate PDF is the landing-page visual/content reference. Those assignment documents are not copied into this repository.

## Submission documents

- [API Documentation](documentation/API_Documentation.pdf)
- [Project Report](documentation/Project_Report.pdf)
- [Postman collection](postman/Task-Management-API.postman_collection.json)
- [Testing evidence instructions](documentation/testing/README.md)

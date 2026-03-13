# School Management API
https://school-management-api-zwop.onrender.com/

This project is a Node.js + Express API backed by a MySQL database hosted on Railway.  
It provides endpoints to add schools and list them sorted by proximity to a given location.  
The API is deployed on Render.

---

## Features
- `GET /` – Health check, confirms API is running.
- `POST /addSchool` – Add a new school with name, address, latitude, and longitude.
- `GET /listSchools?latitude=<lat>&longitude=<lon>` – Retrieve all schools sorted by distance.

---

## Tech Stack
- Node.js (Express)
- MySQL (mysql2 driver)
- Railway (database hosting)
- Render (deployment)

---

## Testing with Postman
To verify the API endpoints:

>> Open Postman and create a new Collection (e.g., School Management API).


``` json
Add requests:

POST /addSchool

Method: POST

URL: https://school-management-api-zwop.onrender.com/addSchool


{
  "name": "Green Valley High",
  "address": "Delhi",
  "latitude": 28.61,
  "longitude": 77.23
} 

json
{
  "message": "School added successfully",
  "id": 74
}
```

``` GET /listSchools

Method: GET

URL: https://school-management-api-zwop.onrender.com/listSchools?latitude=28.61&longitude=77.23


| ID | Name                  | Address                    | Latitude | Longitude | Value               |
|----|-----------------------|----------------------------|----------|-----------|---------------------|
| 5  | ABC School            | 123 Street, Delhi          | 28.6139  | 77.209    | 1.7778706507998516  |
| 72 | Delhi Public School   | Sector 30, Noida           | 28.5743  | 77.356    | 15.497469280594862  |
| 10 | Modern Academy        | 88 Sector 18, Noida        | 28.5355  | 77.391    | 19.983872580927713  |
| 8  | Green Valley School   | 12 Park Lane, Jaipur       | 26.9124  | 75.7873   | 233.5264708447556   |
| 7  | Sunrise Public School | 789 Road, Kanpur           | 26.4499  | 80.3319   | 390.5273347014863   |
| 71 | ABC Public School     | 789 Street, Kanpur         | 26.4499  | 80.3319   | 390.5273347014863   |
| 6  | XYZ School            | 456 Street, Lucknow        | 26.8467  | 80.9462   | 417.0699880232435   |
| 9  | St. Mary's School     | 55 MG Road, Bangalore      | 12.9716  | 77.5946   | 1738.2785834870444  |
| 74 | Blue bells            | Rajgarh                    | 61.6043  | 77.9999   | 3670.386603011714   |
| 73 | MSPS                  | Jhansi                     | 68.5743  | 87.356    | 4494.544469100097   |

```
https://school-management-api-zwop.onrender.com/

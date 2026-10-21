
# TMC — Hospital Monitoring Dashboard

A hospital monitoring dashboard built to support operational visibility using data from Khanza SIMRS.

## Tech Stack

- Frontend: React.js, Vite
- Backend: Node.js, Express.js
- Database: MySQL
- ORM: Prisma (where applicable)
- Testing: Jest

## System Architecture

```mermaid
flowchart TD
    User[Hospital Management] --> FE[React.js + Vite]
    FE --> API[REST API]
    API --> Middleware[Express Middleware]
    Middleware --> Controller[Controller]
    Controller --> Service[Service Layer]
    Service --> DB[(Khanza SIMRS MySQL)]

    Service --> Response[JSON Response]
    Response --> FE
```


## Key Features

- Hospital operational monitoring dashboard
- Patient registration and daily patient statistics
- Outpatient (Rawat Jalan) monitoring
- Polyclinic (Poli) activity and patient visit monitoring
- Doctor and outpatient service monitoring
- Patient queue and waiting status monitoring
- Emergency Department (IGD) monitoring
- Inpatient (Rawat Inap) monitoring
- Hospital room and bed availability monitoring
- Bed occupancy and room status tracking
- Laboratory examination monitoring
- Hospital revenue and payment summaries
- Daily operational statistics and data summaries
- Near real-time data updates for hospital management


## Architecture Notes

- Integrates with an existing Khanza SIMRS database.
- Uses read-only database access where configured.
- Backend services process operational data and expose REST APIs.
- Includes automated backend tests using Jest.

# HR Management System

A standalone HR management application with a Django REST Framework backend and React frontend.

## Project Structure

```
HR folder/
├── hr_project/          # Django project configuration
│   ├── settings.py      # Main settings (PostgreSQL, CORS, etc.)
│   ├── urls.py          # Root URL configuration
│   ├── wsgi.py          # WSGI configuration
│   └── asgi.py          # ASGI configuration
├── hr/                  # HR Django app
│   ├── models.py        # Employee, Attendance, Commission, etc.
│   ├── views.py         # API viewsets
│   ├── serializers.py   # DRF serializers
│   ├── urls.py          # HR API endpoints
│   └── management/
│       └── commands/
│           └── seed_hr_data.py  # Sample data seeder
├── organization/        # Organization Django app
│   ├── models.py        # Branch model
│   ├── views.py         # Branch API viewset
│   └── urls.py          # Organization API endpoints
├── frontend/            # React application
│   ├── src/
│   │   ├── App.jsx      # Main app component with routing
│   │   ├── main.jsx     # React entry point
│   │   └── styles.css   # Application styles
│   ├── index.html       # HTML entry point
│   ├── vite.config.js   # Vite configuration
│   └── package.json     # NPM dependencies
├── manage.py            # Django management script
└── requirements.txt     # Python dependencies
```

## Features

- **Employee Management**: Track employee information, roles, salaries, and schedules
- **Attendance Tracking**: Monitor check-in/check-out times, late arrivals, and absences
- **Commission Management**: Track and manage employee commissions
- **Salary Payments**: Process monthly salary payments with commissions and deductions
- **Movement Logs**: Track employee movements during work hours
- **Leave Requests**: Manage employee leave and early checkout requests
- **Punctuality Records**: Monitor and record attendance violations
- **Branch Management**: Organize employees by office branches

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- PostgreSQL 12 or higher
- npm or yarn

## Backend Setup

### 1. Create and activate a virtual environment

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure PostgreSQL Database

Create a PostgreSQL database:

```sql
CREATE DATABASE hr_database;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE hr_database TO postgres;
```

**Optional**: Set environment variables for custom database configuration:

```bash
# Windows PowerShell
$env:DB_NAME="hr_database"
$env:DB_USER="postgres"
$env:DB_PASSWORD="your_password"
$env:DB_HOST="localhost"
$env:DB_PORT="5432"

# Linux/Mac
export DB_NAME="hr_database"
export DB_USER="postgres"
export DB_PASSWORD="your_password"
export DB_HOST="localhost"
export DB_PORT="5432"
```

### 4. Run database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create a superuser (optional)

```bash
python manage.py createsuperuser
```

### 6. Seed the database with sample data

```bash
python manage.py seed_hr_data
```

This will create:
- 2 branches (Head Office, Lahore Branch)
- 2 commission groups (Sales Team, Support Team)
- 5 employees with various roles
- Attendance records for the last 7 days
- Sample commissions and salary payments

### 7. Run the development server

```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000/api/`

## Frontend Setup

### 1. Navigate to the frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### HR Endpoints (`/api/hr/`)

- `GET /api/hr/employees/` - List all employees
- `POST /api/hr/employees/` - Create new employee
- `GET /api/hr/employees/{id}/` - Get employee details
- `PUT /api/hr/employees/{id}/` - Update employee
- `DELETE /api/hr/employees/{id}/` - Delete employee

- `GET /api/hr/attendance/` - List attendance records
- `GET /api/hr/commissions/` - List commissions
- `GET /api/hr/movements/` - List movement logs
- `GET /api/hr/punctuality/` - List punctuality records
- `GET /api/hr/leave-requests/` - List leave requests
- `GET /api/hr/fines/` - List fines
- `GET /api/hr/salary-payments/` - List salary payments
- `GET /api/hr/salary-history/` - List salary history
- `GET /api/hr/commission-groups/` - List commission groups

### Organization Endpoints (`/api/organization/`)

- `GET /api/organization/branches/` - List all branches
- `POST /api/organization/branches/` - Create new branch

## Development

### Backend Development

- Admin panel: `http://localhost:8000/admin/`
- API documentation: Available through Django REST Framework browsable API
- Database: PostgreSQL (configured in `hr_project/settings.py`)

### Frontend Development

- The frontend uses Vite for fast development and hot module replacement
- API calls are proxied through Vite to avoid CORS issues
- All API requests go through the `api.js` module

## Building for Production

### Backend

```bash
# Collect static files
python manage.py collectstatic

# Use gunicorn or similar WSGI server
pip install gunicorn
gunicorn hr_project.wsgi:application
```

### Frontend

```bash
cd frontend
npm run build
```

The production build will be in `frontend/dist/`

## Environment Variables

### Backend

- `DB_NAME` - Database name (default: `hr_database`)
- `DB_USER` - Database user (default: `postgres`)
- `DB_PASSWORD` - Database password (default: `postgres`)
- `DB_HOST` - Database host (default: `localhost`)
- `DB_PORT` - Database port (default: `5432`)

## Troubleshooting

### Database Connection Issues

1. Ensure PostgreSQL is running
2. Verify database credentials in environment variables or `settings.py`
3. Check that the database exists: `psql -U postgres -l`

### Frontend Not Connecting to Backend

1. Ensure backend is running on port 8000
2. Check Vite proxy configuration in `vite.config.js`
3. Verify CORS settings in `hr_project/settings.py`

### Migration Errors

```bash
# Reset migrations (development only!)
python manage.py migrate --fake hr zero
python manage.py migrate --fake organization zero
python manage.py migrate
```

## License

This is a standalone project for demonstration purposes.

## Support

For issues or questions, please refer to the project documentation or contact the development team.

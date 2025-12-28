import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import HrDashboard from '../HrDashboard.jsx';
import EmployeesPage from '../EmployeesPage.jsx';
import EmployeeProfile from '../EmployeeProfile.jsx';
import AttendancePage from '../AttendancePage.jsx';
import MovementsPage from '../MovementsPage.jsx';
import CommissionsPage from '../CommissionsPage.jsx';
import PunctualityPage from '../PunctualityPage.jsx';
import PaymentsPage from '../PaymentsPage.jsx';
import ApprovalsPage from '../ApprovalsPage.jsx';
import '../styles/main.css';

function App() {
    return (
        <Router>
            <div className="app">
                <main className="main-content p-0">
                    <Routes>
                        <Route path="/" element={<Navigate to="/hr" replace />} />
                        <Route path="/hr/*" element={<HrDashboard />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;

// Mock API for demo purposes - returns static data instead of making HTTP requests

// Demo Data
const branches = [
  { id: 1, name: 'Head Office', address: 'Main Street, Karachi', created_at: '2024-01-01' },
  { id: 2, name: 'Lahore Branch', address: 'Mall Road, Lahore', created_at: '2024-02-01' }
];

const commissionGroups = [
  { id: 1, name: 'Sales Team', description: 'Sales commission group', commission_rate: '5.00' },
  { id: 2, name: 'Support Team', description: 'Support commission group', commission_rate: '3.00' }
];

const employees = [
  {
    id: 1,
    first_name: 'Ahmed',
    last_name: 'Khan',
    email: 'ahmed.khan@example.com',
    phone: '+92-300-1234567',
    whatsapp: '+92-300-1234567',
    role: 'Manager',
    salary: '80000.00',
    branch: 1,
    branch_name: 'Head Office',
    commission_group: null,
    check_in_time: '09:00:00',
    check_out_time: '18:00:00',
    grace_minutes: 15,
    joining_date: '2024-01-15',
    is_active: true
  },
  {
    id: 2,
    first_name: 'Fatima',
    last_name: 'Ali',
    email: 'fatima.ali@example.com',
    phone: '+92-300-2345678',
    whatsapp: '+92-300-2345678',
    role: 'Sales Executive',
    salary: '50000.00',
    branch: 1,
    branch_name: 'Head Office',
    commission_group: 1,
    check_in_time: '09:00:00',
    check_out_time: '18:00:00',
    grace_minutes: 15,
    joining_date: '2024-02-01',
    is_active: true
  },
  {
    id: 3,
    first_name: 'Hassan',
    last_name: 'Raza',
    email: 'hassan.raza@example.com',
    phone: '+92-300-3456789',
    whatsapp: '+92-300-3456789',
    role: 'Support Agent',
    salary: '45000.00',
    branch: 2,
    branch_name: 'Lahore Branch',
    commission_group: 2,
    check_in_time: '09:00:00',
    check_out_time: '18:00:00',
    grace_minutes: 15,
    joining_date: '2024-03-01',
    is_active: true
  },
  {
    id: 4,
    first_name: 'Ayesha',
    last_name: 'Malik',
    email: 'ayesha.malik@example.com',
    phone: '+92-300-4567890',
    whatsapp: '+92-300-4567890',
    role: 'HR Coordinator',
    salary: '55000.00',
    branch: 1,
    branch_name: 'Head Office',
    commission_group: null,
    check_in_time: '09:00:00',
    check_out_time: '18:00:00',
    grace_minutes: 15,
    joining_date: '2024-01-20',
    is_active: true
  },
  {
    id: 5,
    first_name: 'Usman',
    last_name: 'Ahmed',
    email: 'usman.ahmed@example.com',
    phone: '+92-300-5678901',
    whatsapp: '+92-300-5678901',
    role: 'Sales Executive',
    salary: '48000.00',
    branch: 2,
    branch_name: 'Lahore Branch',
    commission_group: 1,
    check_in_time: '09:00:00',
    check_out_time: '18:00:00',
    grace_minutes: 15,
    joining_date: '2024-03-15',
    is_active: true
  }
];

const attendance = [
  { id: 1, employee: 1, employee_name: 'Ahmed Khan', date: '2024-12-28', check_in: '08:55:00', check_out: '18:05:00', status: 'on_time' },
  { id: 2, employee: 2, employee_name: 'Fatima Ali', date: '2024-12-28', check_in: '09:10:00', check_out: '18:00:00', status: 'grace' },
  { id: 3, employee: 3, employee_name: 'Hassan Raza', date: '2024-12-28', check_in: '09:25:00', check_out: '18:10:00', status: 'late' },
  { id: 4, employee: 4, employee_name: 'Ayesha Malik', date: '2024-12-28', check_in: '09:00:00', check_out: null, status: 'present' },
  { id: 5, employee: 5, employee_name: 'Usman Ahmed', date: '2024-12-28', check_in: null, check_out: null, status: 'absent' },
  { id: 6, employee: 1, employee_name: 'Ahmed Khan', date: '2024-12-27', check_in: '09:00:00', check_out: '18:00:00', status: 'on_time' },
  { id: 7, employee: 2, employee_name: 'Fatima Ali', date: '2024-12-27', check_in: '09:05:00', check_out: '18:00:00', status: 'grace' },
  { id: 8, employee: 3, employee_name: 'Hassan Raza', date: '2024-12-27', check_in: '09:00:00', check_out: '18:00:00', status: 'on_time' },
  { id: 9, employee: 4, employee_name: 'Ayesha Malik', date: '2024-12-27', check_in: '09:20:00', check_out: '18:00:00', status: 'late' },
  { id: 10, employee: 5, employee_name: 'Usman Ahmed', date: '2024-12-27', check_in: '09:00:00', check_out: '18:00:00', status: 'on_time' }
];

const movements = [
  { id: 1, employee: 2, employee_name: 'Fatima Ali', start_time: '2024-12-28T10:30:00', end_time: '2024-12-28T11:15:00', reason: 'Client meeting' },
  { id: 2, employee: 3, employee_name: 'Hassan Raza', start_time: '2024-12-28T14:00:00', end_time: null, reason: 'Bank visit' },
  { id: 3, employee: 1, employee_name: 'Ahmed Khan', start_time: '2024-12-27T11:00:00', end_time: '2024-12-27T12:30:00', reason: 'Branch inspection' },
  { id: 4, employee: 5, employee_name: 'Usman Ahmed', start_time: '2024-12-27T15:00:00', end_time: '2024-12-27T16:00:00', reason: 'Document collection' }
];

const commissions = [
  { id: 1, employee: 2, employee_name: 'Fatima Ali', amount: '5000.00', date: '2024-12-20', status: 'unpaid', description: 'December sales' },
  { id: 2, employee: 5, employee_name: 'Usman Ahmed', amount: '3500.00', date: '2024-12-22', status: 'unpaid', description: 'December sales' },
  { id: 3, employee: 2, employee_name: 'Fatima Ali', amount: '4500.00', date: '2024-11-25', status: 'paid', description: 'November sales' },
  { id: 4, employee: 3, employee_name: 'Hassan Raza', amount: '2000.00', date: '2024-12-15', status: 'unpaid', description: 'Support commissions' },
  { id: 5, employee: 5, employee_name: 'Usman Ahmed', amount: '3000.00', date: '2024-11-28', status: 'paid', description: 'November sales' }
];

const punctuality = [
  { id: 1, employee: 3, employee_name: 'Hassan Raza', date: '2024-12-28', record_type: 'late', minutes: 25, notes: 'Traffic delay' },
  { id: 2, employee: 2, employee_name: 'Fatima Ali', date: '2024-12-28', record_type: 'late', minutes: 10, notes: 'Within grace period' },
  { id: 3, employee: 5, employee_name: 'Usman Ahmed', date: '2024-12-28', record_type: 'absence', minutes: null, notes: 'No check-in' },
  { id: 4, employee: 4, employee_name: 'Ayesha Malik', date: '2024-12-27', record_type: 'late', minutes: 20, notes: 'Personal issue' }
];

const leaveRequests = [
  { id: 1, employee: 4, employee_name: 'Ayesha Malik', request_type: 'early_checkout', date: '2024-12-28', reason: 'Medical appointment', status: 'pending', created_at: '2024-12-28T14:30:00' },
  { id: 2, employee: 2, employee_name: 'Fatima Ali', request_type: 'full_day', date: '2024-12-30', reason: 'Family event', status: 'pending', created_at: '2024-12-27T10:00:00' },
  { id: 3, employee: 3, employee_name: 'Hassan Raza', request_type: 'early_checkout', date: '2024-12-26', reason: 'Personal work', status: 'approved', created_at: '2024-12-26T15:00:00' }
];

const fines = [
  { id: 1, employee: 5, employee_name: 'Usman Ahmed', date: '2024-12-28', amount: '500.00', reason: 'Unauthorized absence' },
  { id: 2, employee: 3, employee_name: 'Hassan Raza', date: '2024-12-20', amount: '200.00', reason: 'Late arrival (3rd time this month)' }
];

const salaryPayments = [
  { id: 1, employee: 1, employee_name: 'Ahmed Khan', month: 11, year: 2024, base_salary: '80000.00', commissions: '0.00', deductions: '0.00', total_amount: '80000.00', status: 'paid', paid_on: '2024-11-30' },
  { id: 2, employee: 2, employee_name: 'Fatima Ali', month: 11, year: 2024, base_salary: '50000.00', commissions: '4500.00', deductions: '0.00', total_amount: '54500.00', status: 'paid', paid_on: '2024-11-30' },
  { id: 3, employee: 3, employee_name: 'Hassan Raza', month: 11, year: 2024, base_salary: '45000.00', commissions: '0.00', deductions: '0.00', total_amount: '45000.00', status: 'paid', paid_on: '2024-11-30' },
  { id: 4, employee: 4, employee_name: 'Ayesha Malik', month: 11, year: 2024, base_salary: '55000.00', commissions: '0.00', deductions: '0.00', total_amount: '55000.00', status: 'paid', paid_on: '2024-11-30' },
  { id: 5, employee: 5, employee_name: 'Usman Ahmed', month: 11, year: 2024, base_salary: '48000.00', commissions: '3000.00', deductions: '0.00', total_amount: '51000.00', status: 'paid', paid_on: '2024-11-30' },
  { id: 6, employee: 1, employee_name: 'Ahmed Khan', month: 12, year: 2024, base_salary: '80000.00', commissions: '0.00', deductions: '0.00', total_amount: '80000.00', status: 'unpaid', paid_on: null },
  { id: 7, employee: 2, employee_name: 'Fatima Ali', month: 12, year: 2024, base_salary: '50000.00', commissions: '5000.00', deductions: '0.00', total_amount: '55000.00', status: 'unpaid', paid_on: null },
  { id: 8, employee: 3, employee_name: 'Hassan Raza', month: 12, year: 2024, base_salary: '45000.00', commissions: '2000.00', deductions: '200.00', total_amount: '46800.00', status: 'unpaid', paid_on: null },
  { id: 9, employee: 4, employee_name: 'Ayesha Malik', month: 12, year: 2024, base_salary: '55000.00', commissions: '0.00', deductions: '0.00', total_amount: '55000.00', status: 'unpaid', paid_on: null },
  { id: 10, employee: 5, employee_name: 'Usman Ahmed', month: 12, year: 2024, base_salary: '48000.00', commissions: '3500.00', deductions: '500.00', total_amount: '51000.00', status: 'unpaid', paid_on: null }
];

const salaryHistory = [
  { id: 1, employee: 1, employee_name: 'Ahmed Khan', previous_salary: '75000.00', new_salary: '80000.00', changed_on: '2024-06-01', reason: 'Annual increment' },
  { id: 2, employee: 2, employee_name: 'Fatima Ali', previous_salary: '45000.00', new_salary: '50000.00', changed_on: '2024-07-01', reason: 'Performance bonus' },
  { id: 3, employee: 4, employee_name: 'Ayesha Malik', previous_salary: '50000.00', new_salary: '55000.00', changed_on: '2024-08-01', reason: 'Promotion' }
];

// Helper to parse URL and extract query params
const parseUrl = (url) => {
  const [path, queryString] = url.split('?');
  const params = {};
  if (queryString) {
    queryString.split('&').forEach(param => {
      const [key, value] = param.split('=');
      params[key] = decodeURIComponent(value);
    });
  }
  return { path, params };
};

// Mock API object
const api = {
  get: (url) => {
    const { path, params } = parseUrl(url);

    // Dashboard stats
    if (path.includes('/employees/dashboard_stats')) {
      const unpaidCommissions = commissions.filter(c => c.status === 'unpaid').reduce((sum, c) => sum + parseFloat(c.amount), 0);
      const paidSalaries = salaryPayments.filter(s => s.month === 12 && s.year === 2024 && s.status === 'paid').reduce((sum, s) => sum + parseFloat(s.total_amount), 0);
      const pendingSalaries = salaryPayments.filter(s => s.month === 12 && s.year === 2024 && s.status === 'unpaid').reduce((sum, s) => sum + parseFloat(s.total_amount), 0);

      return Promise.resolve({
        data: {
          total_employees: employees.filter(e => e.is_active).length,
          present_today: attendance.filter(a => a.date === '2024-12-28' && a.check_in).length,
          open_movements_today: movements.filter(m => !m.end_time).length,
          unpaid_commissions_amount: unpaidCommissions,
          total_salaries_paid_this_month: paidSalaries,
          total_salary_pending: pendingSalaries,
          late_today: attendance.filter(a => a.date === '2024-12-28' && a.status === 'late').length,
          absent_today: attendance.filter(a => a.date === '2024-12-28' && a.status === 'absent').length,
          average_checkin_time: '09:08',
          pending_approvals: leaveRequests.filter(r => r.status === 'pending').length,
          total_commissions: commissions.filter(c => c.date >= '2024-12-01').reduce((sum, c) => sum + parseFloat(c.amount), 0),
          total_movements: movements.filter(m => m.start_time.startsWith('2024-12-28')).length
        }
      });
    }

    // Employees
    if (path.includes('/employees')) {
      if (path.match(/\/employees\/\d+/)) {
        const id = parseInt(path.split('/').pop());
        return Promise.resolve({ data: employees.find(e => e.id === id) });
      }
      return Promise.resolve({ data: employees });
    }

    // Branches
    if (path.includes('/branches')) {
      return Promise.resolve({ data: branches });
    }

    // Commission Groups
    if (path.includes('/commission-groups')) {
      return Promise.resolve({ data: commissionGroups });
    }

    // Attendance
    if (path.includes('/attendance')) {
      let filtered = [...attendance];
      if (params.date) filtered = filtered.filter(a => a.date === params.date);
      if (params.employee) filtered = filtered.filter(a => a.employee === parseInt(params.employee));
      if (params.status) filtered = filtered.filter(a => a.status === params.status);
      return Promise.resolve({ data: filtered, results: filtered });
    }

    // Movements
    if (path.includes('/movements')) {
      let filtered = [...movements];
      if (params.employee) filtered = filtered.filter(m => m.employee === parseInt(params.employee));
      return Promise.resolve({ data: filtered });
    }

    // Commissions
    if (path.includes('/commissions')) {
      let filtered = [...commissions];
      if (params.employee) filtered = filtered.filter(c => c.employee === parseInt(params.employee));
      if (params.status) filtered = filtered.filter(c => c.status === params.status);
      return Promise.resolve({ data: filtered });
    }

    // Punctuality
    if (path.includes('/punctuality')) {
      let filtered = [...punctuality];
      if (params.employee) filtered = filtered.filter(p => p.employee === parseInt(params.employee));
      return Promise.resolve({ data: filtered });
    }

    // Leave Requests
    if (path.includes('/leave-requests')) {
      let filtered = [...leaveRequests];
      if (params.status) filtered = filtered.filter(r => r.status === params.status);
      return Promise.resolve({ data: filtered, results: filtered });
    }

    // Fines
    if (path.includes('/fines')) {
      let filtered = [...fines];
      if (params.employee) filtered = filtered.filter(f => f.employee === parseInt(params.employee));
      return Promise.resolve({ data: filtered });
    }

    // Salary Payments
    if (path.includes('/salary-payments')) {
      let filtered = [...salaryPayments];
      if (params.status) filtered = filtered.filter(s => s.status === params.status);
      if (params.month) filtered = filtered.filter(s => s.month === parseInt(params.month));
      if (params.year) filtered = filtered.filter(s => s.year === parseInt(params.year));
      return Promise.resolve({ data: filtered });
    }

    // Salary History
    if (path.includes('/salary-history')) {
      let filtered = [...salaryHistory];
      if (params.employee) filtered = filtered.filter(h => h.employee === parseInt(params.employee));
      return Promise.resolve({ data: filtered });
    }

    return Promise.resolve({ data: [] });
  },

  post: (url, data) => {
    console.log('Mock POST:', url, data);
    return Promise.resolve({ data: { success: true, message: 'Mock data - action simulated' } });
  },

  put: (url, data) => {
    console.log('Mock PUT:', url, data);
    return Promise.resolve({ data: { success: true, message: 'Mock data - action simulated' } });
  },

  delete: (url) => {
    console.log('Mock DELETE:', url);
    return Promise.resolve({ data: { success: true, message: 'Mock data - action simulated' } });
  },

  patch: (url, data) => {
    console.log('Mock PATCH:', url, data);
    return Promise.resolve({ data: { success: true, message: 'Mock data - action simulated' } });
  }
};

export default api;

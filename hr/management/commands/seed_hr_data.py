from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import datetime, timedelta, time
from decimal import Decimal
from hr.models import (
    CommissionGroup, Employee, SalaryHistory, Commission,
    Attendance, MovementLog, PunctualityRecord, LeaveRequest,
    Fine, SalaryPayment
)
from organization.models import Branch


class Command(BaseCommand):
    help = 'Seed the database with sample HR data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding HR data...')

        # Create branches
        branch1, _ = Branch.objects.get_or_create(
            code='HQ',
            defaults={
                'name': 'Head Office',
                'address': 'Main Street, Karachi',
                'phone': '+92-300-1234567',
                'email': 'hq@company.com'
            }
        )
        
        branch2, _ = Branch.objects.get_or_create(
            code='BR1',
            defaults={
                'name': 'Lahore Branch',
                'address': 'Mall Road, Lahore',
                'phone': '+92-300-7654321',
                'email': 'lahore@company.com'
            }
        )

        self.stdout.write(f'Created branches: {branch1.name}, {branch2.name}')

        # Create commission groups
        sales_group, _ = CommissionGroup.objects.get_or_create(
            name='Sales Team',
            defaults={
                'description': 'Sales representatives with commission',
                'commission_rate': Decimal('5.00')
            }
        )
        
        support_group, _ = CommissionGroup.objects.get_or_create(
            name='Support Team',
            defaults={
                'description': 'Customer support team',
                'commission_rate': Decimal('2.50')
            }
        )

        self.stdout.write(f'Created commission groups: {sales_group.name}, {support_group.name}')

        # Create employees
        employees_data = [
            {
                'first_name': 'Ahmed',
                'last_name': 'Khan',
                'email': 'ahmed.khan@company.com',
                'phone': '+92-300-1111111',
                'whatsapp': '+92-300-1111111',
                'role': 'Sales Manager',
                'branch': branch1,
                'commission_group': sales_group,
                'salary': Decimal('80000.00'),
                'check_in_time': time(9, 0),
                'check_out_time': time(18, 0),
                'grace_minutes': 15,
                'joining_date': datetime.now().date() - timedelta(days=365),
            },
            {
                'first_name': 'Fatima',
                'last_name': 'Ali',
                'email': 'fatima.ali@company.com',
                'phone': '+92-300-2222222',
                'whatsapp': '+92-300-2222222',
                'role': 'Sales Executive',
                'branch': branch1,
                'commission_group': sales_group,
                'salary': Decimal('50000.00'),
                'check_in_time': time(9, 0),
                'check_out_time': time(18, 0),
                'grace_minutes': 15,
                'joining_date': datetime.now().date() - timedelta(days=180),
            },
            {
                'first_name': 'Hassan',
                'last_name': 'Raza',
                'email': 'hassan.raza@company.com',
                'phone': '+92-300-3333333',
                'whatsapp': '+92-300-3333333',
                'role': 'Support Specialist',
                'branch': branch2,
                'commission_group': support_group,
                'salary': Decimal('45000.00'),
                'check_in_time': time(9, 30),
                'check_out_time': time(18, 30),
                'grace_minutes': 10,
                'joining_date': datetime.now().date() - timedelta(days=90),
            },
            {
                'first_name': 'Ayesha',
                'last_name': 'Malik',
                'email': 'ayesha.malik@company.com',
                'phone': '+92-300-4444444',
                'whatsapp': '+92-300-4444444',
                'role': 'HR Coordinator',
                'branch': branch1,
                'commission_group': None,
                'salary': Decimal('55000.00'),
                'check_in_time': time(9, 0),
                'check_out_time': time(17, 30),
                'grace_minutes': 15,
                'joining_date': datetime.now().date() - timedelta(days=200),
            },
            {
                'first_name': 'Usman',
                'last_name': 'Ahmed',
                'email': 'usman.ahmed@company.com',
                'phone': '+92-300-5555555',
                'whatsapp': '+92-300-5555555',
                'role': 'Sales Executive',
                'branch': branch2,
                'commission_group': sales_group,
                'salary': Decimal('48000.00'),
                'check_in_time': time(9, 0),
                'check_out_time': time(18, 0),
                'grace_minutes': 15,
                'joining_date': datetime.now().date() - timedelta(days=120),
            },
        ]

        employees = []
        for emp_data in employees_data:
            emp, created = Employee.objects.get_or_create(
                email=emp_data['email'],
                defaults=emp_data
            )
            employees.append(emp)
            if created:
                self.stdout.write(f'Created employee: {emp.first_name} {emp.last_name}')

        # Create attendance records for the last 7 days
        today = timezone.now().date()
        for i in range(7):
            date = today - timedelta(days=i)
            for emp in employees:
                if i == 0 and employees.index(emp) > 2:  # Some employees not checked in today
                    continue
                
                check_in_time = timezone.make_aware(
                    datetime.combine(date, emp.check_in_time or time(9, 0))
                )
                
                # Add some variation
                if i % 2 == 0:
                    check_in_time += timedelta(minutes=5)  # On time
                    status = 'on_time'
                elif i % 3 == 0:
                    check_in_time += timedelta(minutes=20)  # Late
                    status = 'late'
                else:
                    check_in_time += timedelta(minutes=12)  # Grace
                    status = 'grace'
                
                check_out_time = check_in_time + timedelta(hours=8, minutes=30)
                
                Attendance.objects.get_or_create(
                    employee=emp,
                    date=date,
                    defaults={
                        'check_in': check_in_time,
                        'check_out': check_out_time if i > 0 else None,
                        'status': status,
                        'working_hours': timedelta(hours=8, minutes=30) if i > 0 else None,
                    }
                )

        self.stdout.write('Created attendance records')

        # Create some commissions
        for emp in employees[:3]:  # Only for sales employees
            for i in range(5):
                Commission.objects.get_or_create(
                    employee=emp,
                    booking_id=f'BK{1000 + i}',
                    defaults={
                        'amount': Decimal('5000.00') + (i * 1000),
                        'date': today - timedelta(days=i * 7),
                        'status': 'paid' if i > 2 else 'unpaid',
                    }
                )

        self.stdout.write('Created commission records')

        # Create some movement logs
        for emp in employees[:2]:
            MovementLog.objects.get_or_create(
                employee=emp,
                start_time=timezone.now() - timedelta(hours=2),
                defaults={
                    'end_time': timezone.now() - timedelta(hours=1),
                    'reason': 'Client meeting',
                }
            )

        self.stdout.write('Created movement logs')

        # Create salary payments
        current_month = today.month
        current_year = today.year
        
        for emp in employees:
            SalaryPayment.objects.get_or_create(
                employee=emp,
                month=current_month,
                year=current_year,
                defaults={
                    'base_salary': emp.salary,
                    'commission_total': Decimal('10000.00') if emp.commission_group else Decimal('0.00'),
                    'fine_deductions': Decimal('0.00'),
                    'net_amount': emp.salary + (Decimal('10000.00') if emp.commission_group else Decimal('0.00')),
                    'status': 'pending',
                }
            )

        self.stdout.write('Created salary payment records')

        self.stdout.write(self.style.SUCCESS('Successfully seeded HR data!'))

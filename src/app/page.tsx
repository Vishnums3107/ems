import { DashboardHeader } from '@/components/dashboard/header';
import { EmployeeProfileCard } from '@/components/dashboard/employee-profile';
import { AttendanceTracker } from '@/components/dashboard/attendance-tracker';
import { LeaveStatus } from '@/components/dashboard/leave-status';
import { PolicyAdvisor } from '@/components/dashboard/policy-advisor';
import { employee } from '@/lib/placeholder-data';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <h1 className="text-3xl font-headline font-semibold tracking-tight">Welcome, {employee.name.split(' ')[0]}!</h1>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <EmployeeProfileCard />
            <AttendanceTracker />
            <LeaveStatus />
          </div>
          <div className="grid gap-6">
            <PolicyAdvisor />
          </div>
        </div>
      </main>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { leaveData } from '@/lib/placeholder-data';
import { CalendarDays, PlusCircle, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LeaveStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="h-6 w-6" />
          Leave Manager
        </CardTitle>
        <CardDescription>Your leave balance and recent applications.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">Leave Balance</h3>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-xs">Annual</p>
              <p className="text-xl font-bold">{leaveData.balance.annual}</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-xs">Sick</p>
              <p className="text-xl font-bold">{leaveData.balance.sick}</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-xs">Casual</p>
              <p className="text-xl font-bold">{leaveData.balance.casual}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">Recent History</h3>
          <div className="space-y-2">
            {leaveData.history.slice(0, 2).map((leave) => (
              <div key={leave.id} className="flex justify-between items-center p-3 bg-secondary rounded-md">
                <div>
                  <p className="font-medium text-sm">{leave.type} Leave</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(leave.from).toLocaleDateString()} - {new Date(leave.to).toLocaleDateString()}
                  </p>
                </div>
                <Badge
                  variant={leave.status === 'Rejected' ? 'destructive' : 'outline'}
                  className={cn('text-xs', leave.status !== 'Rejected' && 'border-transparent', {
                    'bg-chart-2 text-primary-foreground hover:bg-chart-2/90': leave.status === 'Approved',
                    'bg-chart-4 text-primary hover:bg-chart-4/90': leave.status === 'Pending',
                  })}
                >
                  {leave.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
            <Button className="flex-1" variant="default">
              <PlusCircle className="mr-2 h-4 w-4" /> Apply
            </Button>
            <Button className="flex-1" variant="outline">
              <BookOpen className="mr-2 h-4 w-4" /> View All
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

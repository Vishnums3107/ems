'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, LogIn, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function AttendanceTracker() {
  const [isClient, setIsClient] = useState(false);
  const [clockedIn, setClockedIn] = useState(false);
  const [lastActionTime, setLastActionTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClockAction = () => {
    const newTime = new Date();
    setLastActionTime(newTime);
    setClockedIn(!clockedIn);
    toast({
      title: `Successfully Clocked ${clockedIn ? 'Out' : 'In'}`,
      description: `Time: ${newTime.toLocaleTimeString()}`,
    });
  };

  if (!isClient) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Clock className="h-6 w-6" />
                    Attendance
                </CardTitle>
                <CardDescription>Loading attendance tracker...</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary h-[76px]"></div>
                <Button className="w-full" disabled>
                    <LogIn className="mr-2 h-4 w-4" /> Clock In
                </Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Clock className="h-6 w-6" />
          Attendance
        </CardTitle>
        <CardDescription>
          {currentTime ? `Current time: ${currentTime}` : 'Loading time...'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
          <div>
            <p className="font-semibold text-muted-foreground">Status</p>
            <p className={`text-xl font-bold ${clockedIn ? 'text-chart-2' : 'text-chart-1'}`}>
              {clockedIn ? 'Clocked In' : 'Clocked Out'}
            </p>
          </div>
          {lastActionTime && (
            <div className="text-right">
              <p className="font-semibold text-muted-foreground">{clockedIn ? 'Clocked In At' : 'Clocked Out At'}</p>
              <p className="text-sm">{lastActionTime.toLocaleTimeString()}</p>
            </div>
          )}
        </div>
        <Button onClick={handleClockAction} className="w-full" variant={clockedIn ? 'outline' : 'default'}>
          {clockedIn ? (
            <>
              <LogOut className="mr-2 h-4 w-4" /> Clock Out
            </>
          ) : (
            <>
              <LogIn className="mr-2 h-4 w-4" /> Clock In
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}

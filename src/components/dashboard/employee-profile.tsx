import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { employee } from '@/lib/placeholder-data';
import { AtSign, Briefcase, Edit } from 'lucide-react';
import Image from 'next/image';

export function EmployeeProfileCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="font-headline text-lg">My Profile</CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8">
            <Edit className="h-4 w-4" />
            <span className="sr-only">Edit Profile</span>
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4 pt-4">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <Image src={employee.avatarUrl} alt={employee.name} width={96} height={96} data-ai-hint={employee.avatarHint} className="object-cover" />
          <AvatarFallback className="text-3xl">{employee.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="text-center">
          <h3 className="text-xl font-semibold font-headline">{employee.name}</h3>
          <p className="text-sm text-muted-foreground">{employee.employeeId}</p>
        </div>
        <div className="w-full space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-muted-foreground" />
            <span>{employee.role}</span>
          </div>
          <div className="flex items-center gap-2">
            <AtSign className="h-4 w-4 text-muted-foreground" />
            <a href={`mailto:${employee.email}`} className="hover:underline">{employee.email}</a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

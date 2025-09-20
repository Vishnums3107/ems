import { PlaceHolderImages } from './placeholder-images';

const employeeAvatar = PlaceHolderImages.find(p => p.id === 'employee-avatar');

export const employee = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  role: 'Software Engineer',
  employeeId: 'EMP12345',
  avatarUrl: employeeAvatar?.imageUrl ?? 'https://picsum.photos/seed/1/100/100',
  avatarHint: employeeAvatar?.imageHint ?? 'person portrait',
};

export const leaveData = {
  balance: {
    annual: 15,
    sick: 10,
    casual: 5,
  },
  history: [
    { id: 1, type: 'Annual', from: '2024-05-20', to: '2024-05-22', status: 'Approved' },
    { id: 2, type: 'Sick', from: '2024-04-15', to: '2024-04-15', status: 'Approved' },
    { id: 3, type: 'Annual', from: '2024-07-01', to: '2024-07-05', status: 'Pending' },
  ],
};

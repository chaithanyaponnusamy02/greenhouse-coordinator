export type ActivityStatus = 'pending' | 'approved' | 'rejected';

export interface Activity {
  id: string;
  title: string;
  category: string;
  description: string;
  date: string;
  status: ActivityStatus;
  proofDocument?: string;
  score?: number;
  auditorComments?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'approved' | 'rejected' | 'score_assigned' | 'general';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ScoreHistory {
  month: string;
  score: number;
}

export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'Solar Panel Installation',
    category: 'Energy',
    description: 'Installed 20 solar panels on the main building rooftop to reduce carbon footprint',
    date: '2026-01-15',
    status: 'approved',
    proofDocument: 'solar-panel-installation.pdf',
    score: 95,
    auditorComments: 'Excellent initiative with comprehensive documentation',
    createdAt: '2026-01-15T10:30:00'
  },
  {
    id: '2',
    title: 'Tree Plantation Drive',
    category: 'Plantation',
    description: 'Planted 150 native tree saplings in the campus area',
    date: '2026-01-22',
    status: 'approved',
    proofDocument: 'tree-plantation-photos.jpg',
    score: 88,
    auditorComments: 'Good effort, ensure proper maintenance',
    createdAt: '2026-01-22T14:20:00'
  },
  {
    id: '3',
    title: 'Rainwater Harvesting System',
    category: 'Water',
    description: 'Implemented rainwater harvesting system for hostel building',
    date: '2026-02-01',
    status: 'pending',
    proofDocument: 'rainwater-system-design.pdf',
    createdAt: '2026-02-01T09:15:00'
  },
  {
    id: '4',
    title: 'Plastic-Free Campus Campaign',
    category: 'Waste',
    description: 'Initiated campus-wide campaign to eliminate single-use plastics',
    date: '2026-02-05',
    status: 'rejected',
    proofDocument: 'campaign-report.pdf',
    auditorComments: 'Need more evidence of actual implementation and impact measurement',
    createdAt: '2026-02-05T11:45:00'
  },
  {
    id: '5',
    title: 'LED Bulb Replacement',
    category: 'Energy',
    description: 'Replaced all traditional bulbs with LED in the library and labs',
    date: '2026-02-08',
    status: 'pending',
    proofDocument: 'led-installation-invoice.pdf',
    createdAt: '2026-02-08T16:00:00'
  },
  {
    id: '6',
    title: 'Composting Unit Setup',
    category: 'Waste',
    description: 'Set up organic waste composting unit near the cafeteria',
    date: '2025-12-10',
    status: 'approved',
    proofDocument: 'composting-unit.jpg',
    score: 82,
    auditorComments: 'Well implemented, monitor the output quality',
    createdAt: '2025-12-10T13:30:00'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'approved',
    title: 'Activity Approved',
    message: 'Your activity "Solar Panel Installation" has been approved with a score of 95',
    timestamp: '2026-01-20T14:30:00',
    read: true
  },
  {
    id: '2',
    type: 'score_assigned',
    title: 'Score Assigned',
    message: 'Your activity "Tree Plantation Drive" has been scored: 88/100',
    timestamp: '2026-01-25T10:15:00',
    read: true
  },
  {
    id: '3',
    type: 'rejected',
    title: 'Activity Rejected',
    message: 'Your activity "Plastic-Free Campus Campaign" needs revision. Check auditor comments.',
    timestamp: '2026-02-07T09:45:00',
    read: false
  },
  {
    id: '4',
    type: 'general',
    title: 'Certification Update',
    message: 'Green Campus Certification evaluation will be conducted next month',
    timestamp: '2026-02-09T16:20:00',
    read: false
  }
];

export const mockScoreHistory: ScoreHistory[] = [
  { month: 'Sep', score: 245 },
  { month: 'Oct', score: 312 },
  { month: 'Nov', score: 378 },
  { month: 'Dec', score: 460 },
  { month: 'Jan', score: 643 },
  { month: 'Feb', score: 643 }
];

export const facultyProfile = {
  name: 'Dr. Sarah Anderson',
  email: 'sarah.anderson@university.edu',
  department: 'Environmental Science',
  phone: '+1 (555) 123-4567',
  joinDate: '2024-08-15',
  avatar: 'SA'
};

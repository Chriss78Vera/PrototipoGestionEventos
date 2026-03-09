export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: number;
  registeredCount: number;
  availableSpots: number;
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  registrationDate: string;
  eventName: string;
  eventId: string;
}

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Science Fair 2026",
    description: "Annual science fair showcasing student projects and innovations in STEM fields.",
    date: "2026-04-15",
    location: "Main Auditorium",
    capacity: 200,
    registeredCount: 145,
    availableSpots: 55,
  },
  {
    id: "2",
    title: "Literature Symposium",
    description: "A day dedicated to exploring contemporary literature with guest authors.",
    date: "2026-04-22",
    location: "Library Hall",
    capacity: 100,
    registeredCount: 78,
    availableSpots: 22,
  },
  {
    id: "3",
    title: "Mathematics Competition",
    description: "Inter-school mathematics competition for students of all levels.",
    date: "2026-05-05",
    location: "Classroom Building A",
    capacity: 150,
    registeredCount: 120,
    availableSpots: 30,
  },
  {
    id: "4",
    title: "Art Exhibition Opening",
    description: "Opening night for the annual student art exhibition featuring paintings, sculptures, and digital art.",
    date: "2026-05-12",
    location: "Art Gallery",
    capacity: 80,
    registeredCount: 65,
    availableSpots: 15,
  },
  {
    id: "5",
    title: "Sports Day",
    description: "Annual sports day with various athletic competitions and team games.",
    date: "2026-05-20",
    location: "Sports Complex",
    capacity: 300,
    registeredCount: 256,
    availableSpots: 44,
  },
  {
    id: "6",
    title: "Music Festival",
    description: "Student music performances featuring choir, orchestra, and solo artists.",
    date: "2026-06-01",
    location: "Concert Hall",
    capacity: 250,
    registeredCount: 198,
    availableSpots: 52,
  },
];

export const mockParticipants: Participant[] = [
  {
    id: "1",
    name: "Emma Johnson",
    email: "emma.j@school.edu",
    registrationDate: "2026-03-05",
    eventName: "Science Fair 2026",
    eventId: "1",
  },
  {
    id: "2",
    name: "Liam Smith",
    email: "liam.s@school.edu",
    registrationDate: "2026-03-06",
    eventName: "Science Fair 2026",
    eventId: "1",
  },
  {
    id: "3",
    name: "Olivia Brown",
    email: "olivia.b@school.edu",
    registrationDate: "2026-03-07",
    eventName: "Literature Symposium",
    eventId: "2",
  },
  {
    id: "4",
    name: "Noah Davis",
    email: "noah.d@school.edu",
    registrationDate: "2026-03-08",
    eventName: "Mathematics Competition",
    eventId: "3",
  },
  {
    id: "5",
    name: "Ava Wilson",
    email: "ava.w@school.edu",
    registrationDate: "2026-03-09",
    eventName: "Art Exhibition Opening",
    eventId: "4",
  },
  {
    id: "6",
    name: "William Martinez",
    email: "william.m@school.edu",
    registrationDate: "2026-03-09",
    eventName: "Sports Day",
    eventId: "5",
  },
  {
    id: "7",
    name: "Sophia Anderson",
    email: "sophia.a@school.edu",
    registrationDate: "2026-03-10",
    eventName: "Music Festival",
    eventId: "6",
  },
  {
    id: "8",
    name: "James Taylor",
    email: "james.t@school.edu",
    registrationDate: "2026-03-10",
    eventName: "Science Fair 2026",
    eventId: "1",
  },
];

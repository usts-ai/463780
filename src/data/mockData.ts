// Données mockées pour l'application RevisIA
export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  progress: number;
  lastSession?: string;
  quizCount: number;
  noteCount: number;
}

export interface Quiz {
  id: string;
  subjectId: string;
  title: string;
  questions: number;
  difficulty: 'facile' | 'moyen' | 'difficile';
  lastScore?: number;
  bestScore?: number;
}

export interface Note {
  id: string;
  subjectId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  content: string;
  tags: string[];
}

export interface User {
  name: string;
  avatar: string;
  streakDays: number;
  friends: Friend[];
  statistics: {
    quizCompleted: number;
    notesCreated: number;
    studyHours: number;
    averageScore: number;
  }
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'studying';
}

export interface WeeklyProgress {
  day: string;
  studyMinutes: number;
}

export interface SubjectProgress {
  subject: string;
  score: number;
  color: string;
}

// Données mockées
export const currentUser: User = {
  name: "Thomas Durant",
  avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  streakDays: 5,
  friends: [
    { id: "1", name: "Emma Legrand", avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", status: "online" },
    { id: "2", name: "Lucas Martin", avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", status: "studying" },
    { id: "3", name: "Léa Petit", avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", status: "offline" },
    { id: "4", name: "Nathan Dubois", avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", status: "online" }
  ],
  statistics: {
    quizCompleted: 24,
    notesCreated: 31,
    studyHours: 18,
    averageScore: 78
  }
};

export const subjects: Subject[] = [
  {
    id: "1",
    name: "Mathématiques",
    icon: "📊",
    color: "#6C5CE7",
    progress: 68,
    lastSession: "Aujourd'hui",
    quizCount: 8,
    noteCount: 12
  },
  {
    id: "2",
    name: "Physique-Chimie",
    icon: "⚗️",
    color: "#00B894",
    progress: 42,
    lastSession: "Hier",
    quizCount: 6,
    noteCount: 9
  },
  {
    id: "3",
    name: "Français",
    icon: "📝",
    color: "#E84393",
    progress: 75,
    lastSession: "Il y a 3 jours",
    quizCount: 4,
    noteCount: 7
  },
  {
    id: "4",
    name: "Histoire-Géo",
    icon: "🌍",
    color: "#FF7675",
    progress: 51,
    lastSession: "Il y a 2 jours",
    quizCount: 5,
    noteCount: 6
  },
  {
    id: "5",
    name: "Anglais",
    icon: "🇬🇧",
    color: "#0984E3",
    progress: 89,
    lastSession: "Aujourd'hui",
    quizCount: 7,
    noteCount: 5
  },
  {
    id: "6",
    name: "SVT",
    icon: "🌱",
    color: "#00CEC9",
    progress: 35,
    lastSession: "Il y a 5 jours",
    quizCount: 3,
    noteCount: 4
  }
];

export const recentQuizzes: Quiz[] = [
  {
    id: "q1",
    subjectId: "1",
    title: "Équations du second degré",
    questions: 10,
    difficulty: "moyen",
    lastScore: 80,
    bestScore: 90
  },
  {
    id: "q2",
    subjectId: "2",
    title: "Forces et mouvement",
    questions: 15,
    difficulty: "difficile",
    lastScore: 75,
    bestScore: 85
  },
  {
    id: "q3",
    subjectId: "3",
    title: "Figures de style",
    questions: 12,
    difficulty: "facile",
    lastScore: 95,
    bestScore: 100
  },
  {
    id: "q4",
    subjectId: "5",
    title: "Verbes irréguliers",
    questions: 20,
    difficulty: "moyen",
    lastScore: 88,
    bestScore: 92
  }
];

export const recentNotes: Note[] = [
  {
    id: "n1",
    subjectId: "1",
    title: "Dérivées et intégrales",
    createdAt: "2025-08-28",
    updatedAt: "2025-08-30",
    content: "Les formules principales des dérivées et leurs applications...",
    tags: ["dérivées", "calcul", "formules"]
  },
  {
    id: "n2",
    subjectId: "4",
    title: "La Seconde Guerre mondiale",
    createdAt: "2025-08-25",
    updatedAt: "2025-08-25",
    content: "Chronologie des événements majeurs de la Seconde Guerre mondiale...",
    tags: ["guerre", "histoire", "1939-1945"]
  },
  {
    id: "n3",
    subjectId: "2",
    title: "Réactions d'oxydoréduction",
    createdAt: "2025-08-29",
    updatedAt: "2025-08-29",
    content: "Principes et exemples de réactions d'oxydoréduction...",
    tags: ["chimie", "redox", "électrons"]
  }
];

export const weeklyProgress: WeeklyProgress[] = [
  { day: "Lun", studyMinutes: 45 },
  { day: "Mar", studyMinutes: 60 },
  { day: "Mer", studyMinutes: 30 },
  { day: "Jeu", studyMinutes: 90 },
  { day: "Ven", studyMinutes: 75 },
  { day: "Sam", studyMinutes: 120 },
  { day: "Dim", studyMinutes: 60 }
];

export const subjectProgress: SubjectProgress[] = [
  { subject: "Mathématiques", score: 78, color: "#6C5CE7" },
  { subject: "Physique-Chimie", score: 65, color: "#00B894" },
  { subject: "Français", score: 82, color: "#E84393" },
  { subject: "Histoire-Géo", score: 70, color: "#FF7675" },
  { subject: "Anglais", score: 90, color: "#0984E3" },
  { subject: "SVT", score: 60, color: "#00CEC9" }
];

export const upcomingEvents = [
  {
    id: "e1",
    title: "Quiz de mathématiques",
    date: "Aujourd'hui, 16:30",
    subject: "Mathématiques",
    color: "#6C5CE7"
  },
  {
    id: "e2",
    title: "Révision d'anglais",
    date: "Demain, 14:00",
    subject: "Anglais",
    color: "#0984E3"
  },
  {
    id: "e3",
    title: "Partage de notes SVT",
    date: "01/09, 18:00",
    subject: "SVT",
    color: "#00CEC9"
  }
];

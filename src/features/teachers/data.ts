export type TeacherStatus = "active" | "invited";

export interface TeacherRecord {
  id: string;
  name: string;
  email: string;
  classes: string;
  lastSignIn: string;
  status: TeacherStatus;
}

export const INITIAL_TEACHERS: TeacherRecord[] = [
  {
    id: "teacher-reyes",
    name: "Ms. Reyes",
    email: "reyes@school.edu.ph",
    classes: "Grade 7 Sunflower",
    lastSignIn: "Today",
    status: "active",
  },
  {
    id: "teacher-santos",
    name: "Mr. Santos",
    email: "santos@school.edu.ph",
    classes: "Grade 8 Mabini",
    lastSignIn: "Yesterday",
    status: "active",
  },
  {
    id: "teacher-cruz",
    name: "Ms. Cruz",
    email: "cruz@school.edu.ph",
    classes: "No classes yet",
    lastSignIn: "Not yet",
    status: "invited",
  },
  {
    id: "teacher-villanueva",
    name: "Ms. Villanueva",
    email: "villanueva@school.edu.ph",
    classes: "Grade 5 Sampaguita",
    lastSignIn: "Today",
    status: "active",
  },
  {
    id: "teacher-delatorre",
    name: "Mr. Dela Torre",
    email: "delatorre@school.edu.ph",
    classes: "Grade 6 Rizal",
    lastSignIn: "2 days ago",
    status: "active",
  },
];

export interface Student {
    id: number;
    name: string;
    grade: 'A' | 'B' | 'C';
    email: string;
    attendance: number;
}

export const studentsData: Student[] = [
    { id: 1, name: 'Rahul Sharma', grade: 'A', email: 'rahul.sharma@example.com', attendance: 95 },
    { id: 2, name: 'Priya Gupta', grade: 'B', email: 'priya.gupta@example.com', attendance: 88 },
    { id: 3, name: 'Amit Verma', grade: 'C', email: 'amit.verma@example.com', attendance: 76 },
    { id: 4, name: 'Sneha Reddy', grade: 'A', email: 'sneha.reddy@example.com', attendance: 90 },
    { id: 5, name: 'Ravi Kumar', grade: 'B', email: 'ravi.kumar@example.com', attendance: 85 },
    { id: 6, name: 'Anjali Singh', grade: 'C', email: 'anjali.singh@example.com', attendance: 80 },
    { id: 7, name: 'Vikram Patel', grade: 'A', email: 'vikram.patel@example.com', attendance: 92 },
    { id: 8, name: 'Neha Joshi', grade: 'B', email: 'neha.joshi@example.com', attendance: 87 },
    { id: 9, name: 'Karan Mehta', grade: 'C', email: 'karan.mehta@example.com', attendance: 75 },
    { id: 10, name: 'Pooja Nair', grade: 'A', email: 'pooja.nair@example.com', attendance: 94 },
];

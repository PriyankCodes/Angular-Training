export interface StudentResponse {
    id: number;
    name: string;
    age: number | null;
    email: string;
}

export interface StudentRequest {
    name: string;
    age: number | null;
    email: string;
}

export type Student = StudentResponse;
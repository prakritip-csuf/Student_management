import type { Student } from "../types/student.types";

export let students: Student[] = [
    {
        id: 1,
        name: "Prakriti Paudel",
        email: "prakritip23@gmail.com",
        age: 25,
        major: "Computer Science",
        gradLevel: "senior",
        status: "active",
        gpa: 3.8,
    },
    {
        id: 2,
        name: "Prinsha Doe",
        email: "LwZQa@example.com",
        age: 22,
        major: "Psychology",          
        gradLevel: "freshman",
        status: "inactive",
        gpa: 3.9,
    },
    {
        id: 3,
        name: "John Doe",
        email: "LwZQa@example.com",
        age: 24,
        major: "Biology",          
        gradLevel: "freshman",
        status: "inactive",
        gpa: 3.2,
    }
];

let nextId = 4;

export function generateId(): number {
    return nextId++;
}

export function setStudents(newStudents: Student[]): void {
    students = newStudents;
}
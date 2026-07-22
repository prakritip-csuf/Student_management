export type GradLevel = "freshman" | "sophomore" | "junior" | "senior";

export type studentStatus = "active" | "inactive" | "graduated";

export interface Student {
    readonly id: number; // readonly means once the student ID is created it should not be changed.
    name: string;
    email: string;
    age: number;
    major: string;
    gradLevel: GradLevel;
    status: studentStatus;
    gpa?: number; // gpa is optional
}

export type CreateStudentInput = Omit<Student, "id">; // Omit means we are omitting the id  properties from Student type when creating a new student.

export type UpdateStudentInput = Partial<Omit<Student, "id">>; // Partial means all properties are optional when updating a student. 

export type DeleteStudentInput = Pick<Student, "id">;

export interface ApiResponse<T> {
    success: boolean;
    data?: T; // data is optional
    error?: string;
}
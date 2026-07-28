// contains CRUD operations for students

import {
    type ApiResponse,
    type CreateStudentInput,
    type GradLevel,
    type Student,
    type studentStatus,
    type UpdateStudentInput
} from "../types/student.types";

import {
    generateId, setStudents, students
} from "../data/student.data";

import {
    isValidEmail, isValidGpa
} from "../utils/validation";


export function getAllStudents(): Student[] {
    return students;
}

export function getStudentById(id: number): Student | undefined {
    return students.find((student) => student.id === id);
}

export function createStudent(studentData: CreateStudentInput): Student {
    const newStudent: Student = {
        id: generateId(),
        ...studentData
    };

    students.push(newStudent);
    return newStudent;
}

export function createStudentSafe(studentData: CreateStudentInput): ApiResponse<Student> {
    if(!studentData.name.trim()) {
        return {
            success: false,
            error: "Name is required."
        };
    }

    if(!isValidEmail(studentData.email)) {
        return {
            success: false,
            error: "Invalid email format."
        };
    }

    if(!isValidGpa(studentData.gpa)) {
        return {
            success: false,
            error: "GPA must be between 0 and 4."
        };
    }

    if(studentData.age < 16) {
        return {
            success: false,
            error: "Student must be at least 16 years old."
        };
    }

    const emailAlreadyExists = students.some(
        (student) => student.email === studentData.email
    );

    if(emailAlreadyExists) {
        return {
            success: false,
            error: "Email already exists."
        };
    }

    const newStudent = createStudent(studentData);
    return {
        success: true,
        data: newStudent
    };
}

export function updateStudent(
    id: number,
    updates: UpdateStudentInput
): Student | undefined {
    const student = getStudentById(id);
    if (!student) {
        return undefined;
    }

    Object.assign(student, updates);
    return student;
}

export function deleteStudent(id: number): boolean {
    const originalLength = students.length;

    const updateStudents = students.filter((student) => student.id !== id);
    setStudents(updateStudents);

    return updateStudents.length < originalLength; // return true if a student was deleted, false otherwise
}

export function searchStudentsByName(searchTerm: string): Student[] {
    return students.filter((student) =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
}

export function filterStudentsByStatus(status: studentStatus): Student[] {
  return students.filter((student) => student.status === status);
}

export function filterStudentsByGradeLevel(gradeLevel: GradLevel): Student[] {
  return students.filter((student) => student.gradLevel === gradeLevel);
}

export function getStudentResponse(id: number): ApiResponse<Student> {
  const student = getStudentById(id);

  if (!student) {
    return {
      success: false,
      error: "Student not found"
    };
  }

  return {
    success: true,
    data: student
  };
}




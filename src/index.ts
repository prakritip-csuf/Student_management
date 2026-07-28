import {
    createStudentSafe, deleteStudent, filterStudentsByStatus,
    getAllStudents, getStudentResponse, searchStudentsByName, updateStudent
} from "./services/student.service";

console.log("\n--- All Students ---");
console.log(getAllStudents());

console.log("\n--- Create Student ---");
console.log(
    createStudentSafe({
        name: "Prakriti Paudel",
        email: "prakriti@gmail.com",
        age: 20,
        major: "Computer Science",
        gradLevel: "freshman",
        status: "active",
        gpa: 3.86
    })
);

console.log("\nFind student by ID:");
console.log(getStudentResponse(1));

console.log("\nUpdate student:");
console.log(
  updateStudent(1, {
    major: "Software Engineering",
    gpa: 3.85
  })
);

console.log("\nSearch students by name:");
console.log(searchStudentsByName("prakriti"));

console.log("\nFilter students by status:");
console.log(filterStudentsByStatus("active"));

console.log("\nDelete student:");
console.log(deleteStudent(2));

console.log("\nFinal students:");
console.log(getAllStudents());
// it contains helper functions

export function isValidEmail(email: string): boolean {
    return email.includes("@") && email.includes(".")
}

export function isValidGpa(gpa?: number): boolean {
    if( gpa === undefined) {
        return true;
    }

    return gpa >= 0 && gpa <= 4;
}
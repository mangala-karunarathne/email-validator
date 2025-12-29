// Function to validate a single email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

// Function to validate multiple emails separated by comma
function validateEmails(input) {
    if (!input) return false; // empty input is invalid
    const emails = input.split(',');
    for (let email of emails) {
        if (!isValidEmail(email)) {
            return false; // return false if any email is invalid
        }
    }
    return true; // all emails are valid
}

// Export the function so it can be imported in SaaS platform
module.exports = validateEmails;
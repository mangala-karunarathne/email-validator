const validateEmails = require('../src/emailValidator');

// Test cases
const tests = [
    "test@example.com",
    "test@example.com, hello@world.com",
    "test@example.com,invalid-email",
    "",
    "2",
    "user@domain.com, user2@domain.co.in"
];

tests.forEach((input) => {
    console.log(`Input: "${input}" =>`, validateEmails(input));
});
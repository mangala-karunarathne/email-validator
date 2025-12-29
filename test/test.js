const { validateEmails } = require("../src/index");

(async () => {
  console.log(
    "Email Validation Result1:",
    await validateEmails("user1@example.com,invalid-email")
  );

  console.log(
    "Email Validation Result2:",
    await validateEmails("user1@example.com,user2@example.com")
  );

  console.log(
    "Email Validation Result3:",
    await validateEmails("invalid-email,user2@example.com")
  );
})();
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

exports.validateEmails = async (data) => {
  const input = typeof data === "string" ? data : data?.input;

  if (!input) {
    return "invalid";
  }

  const emails = input.split(",");

  for (const email of emails) {
    if (!isValidEmail(email)) {
       return "invalid"; // stop immediately
    }
  }

   return "valid";
};
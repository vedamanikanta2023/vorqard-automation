import { randomUUID } from "crypto";
import type { SignupTestData } from "../../../src/web/pages/SignupPage";

export function createSignupTestData(): SignupTestData {
  const baseEmail = process.env.SIGNUP_TEST_EMAIL;
  const contactNumber = process.env.SIGNUP_TEST_CONTACT_NUMBER;
  if (!baseEmail || !contactNumber) {
    throw new Error(
      "Set SIGNUP_TEST_EMAIL and SIGNUP_TEST_CONTACT_NUMBER to run signup submission tests.",
    );
  }

  const [emailName, emailDomain, ...extraParts] = baseEmail.split("@");
  if (!emailName || !emailDomain || extraParts.length > 0) {
    throw new Error("SIGNUP_TEST_EMAIL must be a valid email address.");
  }

  const uniqueId = randomUUID().replace(/-/g, "").slice(0, 12);

  return {
    organizationName: `Automation Pharmacy ${uniqueId}`,
    fullName: `Admin ${uniqueId}`,
    organizationType: "Pharmacy",
    countryCode: "+91",
    contactNumber,
    businessEmail: `${emailName}+signup-${uniqueId}@${emailDomain}`,
  };
}

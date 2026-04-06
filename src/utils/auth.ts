// src/utils/auth.ts

export const getLoggedInUserEmail = (): string | null => {
  const authToken = localStorage.getItem("authToken");

  if (!authToken) {
    return null;
  }

  try {
    // JWTs typically have three parts: header, payload, signature
    // The payload (second part) contains the claims
    const payloadBase64 = authToken.split('.')[1];
    const decodedPayload = JSON.parse(atob(payloadBase64));

    // Assuming the email is stored in a 'email' or 'sub' (subject) claim
    // You might need to adjust 'email' based on your JWT structure
    return decodedPayload.email || decodedPayload.sub || null;
  } catch (error) {
    console.error("Error decoding auth token:", error);
    return null;
  }
};

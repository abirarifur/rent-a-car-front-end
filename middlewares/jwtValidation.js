import { jwtVerify } from "jose";

// This function will verify if the user is authenticated
export default async function isAuthenticated(req) {
  const authHeader = req.headers.get("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }

  const token = authHeader.split(" ")[1];

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    // Verify the token
    await jwtVerify(token, secret);
    // Optionally, you can return the decoded token if needed for further use
    return true;
  } catch (err) {
    // Token verification failed
    return false;
  }
}

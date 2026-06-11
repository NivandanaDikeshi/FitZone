import jwt from "jsonwebtoken";

export async function POST(req) {
  const body = await req.json();

  const { email, password } = body;

  if (
    email === "admin@gmail.com" &&
    password === "admin123"
  ) {
    const token = jwt.sign(
      { email },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    return Response.json({ token });
  }

  return Response.json(
    { message: "Invalid credentials" },
    { status: 401 }
  );
}
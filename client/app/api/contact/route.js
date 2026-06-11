import { connectDB } from "../../../lib/mongodb";
import Contact from "../../../models/Contact";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const result = await Contact.create(body);

    return Response.json({ success: true, result });
  } catch (error) {
    console.log(error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
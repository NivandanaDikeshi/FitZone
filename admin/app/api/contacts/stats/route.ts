import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";

async function isAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get("fitzone_admin_token")?.value;
  if (!token) return false;
  const payload = await verifyToken(token);
  return !!payload;
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();

    const totalContacts = await Contact.countDocuments();
    const unreadContacts = await Contact.countDocuments({ status: "unread" });
    const readContacts = await Contact.countDocuments({ status: "read" });

    // Last 7 days contacts
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentContacts = await Contact.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
    });

    // Last 5 recent messages
    const latestMessages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Monthly chart data (last 6 months)
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const start = new Date(date.getFullYear(), date.getMonth(), 1);
      const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      const count = await Contact.countDocuments({
        createdAt: { $gte: start, $lte: end },
      });
      monthlyData.push({
        month: start.toLocaleString("default", { month: "short" }),
        count,
      });
    }

    return NextResponse.json({
      stats: {
        total: totalContacts,
        unread: unreadContacts,
        read: readContacts,
        recent: recentContacts,
      },
      latestMessages,
      monthlyData,
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

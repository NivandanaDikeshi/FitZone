"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import StatCard from "@/components/StatCard";

interface Stats {
  total: number;
  unread: number;
  read: number;
  recent: number;
}

interface MonthlyData {
  month: string;
  count: number;
}

interface LatestMessage {
  _id: string;
  fullName: string;
  email: string;
  subject: string;
  status: string;
  createdAt: string;
}

interface AdminData {
  name: string;
  email: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [monthly, setMonthly] = useState<MonthlyData[]>([]);
  const [latest, setLatest] = useState<LatestMessage[]>([]);
  const [admin, setAdmin] = useState<AdminData>({ name: "Admin", email: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [meRes, statsRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch("/api/contacts/stats"),
        ]);

        if (meRes.status === 401) {
          router.push("/login");
          return;
        }

        const meData = await meRes.json();
        const statsData = await statsRes.json();

        if (meData.admin) {
          setAdmin({ name: meData.admin.name, email: meData.admin.email });
        }

        if (statsData.stats) {
          setStats(statsData.stats);
          setMonthly(statsData.monthlyData || []);
          setLatest(statsData.latestMessages || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [router]);

  const maxCount = monthly.length ? Math.max(...monthly.map((m) => m.count), 1) : 1;

  function timeAgo(dateStr: string) {
    const date = new Date(dateStr);
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        adminName={admin.name}
        adminEmail={admin.email}
        unreadCount={stats?.unread}
      />

      {/* Main content */}
      <main
        style={{
          flex: 1,
          marginLeft: 260,
          padding: "36px 40px",
          minHeight: "100vh",
        }}
      >
        <TopBar
          title="DASHBOARD"
          subtitle={`Welcome back, ${admin.name}`}
        />

        {loading ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 300,
              gap: 12,
              color: "var(--text-muted)",
            }}
          >
            <div className="spinner" />
            Loading dashboard...
          </div>
        ) : (
          <>
            {/* Stat Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 20,
                marginBottom: 32,
              }}
            >
              <StatCard
                title="Total Messages"
                value={stats?.total ?? 0}
                color="#f97316"
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                }
              />
              <StatCard
                title="Unread Messages"
                value={stats?.unread ?? 0}
                color="#ef4444"
                badge="Needs attention"
                badgeColor="#ef4444"
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                }
              />
              <StatCard
                title="Read Messages"
                value={stats?.read ?? 0}
                color="#22c55e"
                badge="Processed"
                badgeColor="#22c55e"
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                }
              />
              <StatCard
                title="Last 7 Days"
                value={stats?.recent ?? 0}
                color="#3b82f6"
                badge="This week"
                badgeColor="#3b82f6"
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
                  </svg>
                }
              />
            </div>

            {/* Chart + Latest Messages */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginBottom: 20,
              }}
            >
              {/* Monthly Chart */}
              <div className="card" style={{ padding: 28 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 24,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 18,
                        color: "var(--text-primary)",
                        letterSpacing: "0.05em",
                      }}
                    >
                      MONTHLY MESSAGES
                    </h3>
                    <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>
                      Last 6 months overview
                    </p>
                  </div>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--brand-orange)",
                      boxShadow: "0 0 12px var(--brand-orange)",
                    }}
                  />
                </div>

                {/* Bar Chart */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 10,
                    height: 160,
                    paddingBottom: 30,
                    position: "relative",
                  }}
                >
                  {/* Y-axis grid lines */}
                  {[0, 25, 50, 75, 100].map((pct) => (
                    <div
                      key={pct}
                      style={{
                        position: "absolute",
                        bottom: 30 + (pct / 100) * 130,
                        left: 0,
                        right: 0,
                        height: 1,
                        background: "var(--border)",
                        opacity: 0.5,
                      }}
                    />
                  ))}

                  {monthly.map((m, i) => {
                    const barH = Math.round((m.count / maxCount) * 130);
                    return (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 6,
                          height: "100%",
                          justifyContent: "flex-end",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            color: "var(--brand-orange)",
                            fontWeight: 700,
                            opacity: m.count > 0 ? 1 : 0,
                            transition: "opacity 0.2s",
                          }}
                        >
                          {m.count}
                        </div>
                        <div
                          style={{
                            width: "100%",
                            height: barH || 4,
                            background:
                              i === monthly.length - 1
                                ? "var(--brand-orange)"
                                : "rgba(249,115,22,0.35)",
                            borderRadius: "6px 6px 0 0",
                            transition: "height 0.8s ease",
                            position: "relative",
                            overflow: "hidden",
                          }}
                        >
                          {i === monthly.length - 1 && (
                            <div
                              style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: 40,
                                background:
                                  "linear-gradient(white, transparent)",
                                opacity: 0.1,
                              }}
                            />
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "var(--text-muted)",
                            fontWeight: 600,
                            position: "absolute",
                            bottom: 0,
                          }}
                        >
                          {m.month}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Latest Messages Preview */}
              <div className="card" style={{ padding: 28 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 18,
                        color: "var(--text-primary)",
                        letterSpacing: "0.05em",
                      }}
                    >
                      RECENT INBOX
                    </h3>
                    <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>
                      Latest contact submissions
                    </p>
                  </div>
                  <Link
                    href="/contacts"
                    style={{
                      fontSize: 12,
                      color: "var(--brand-orange)",
                      textDecoration: "none",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    View all
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                  </Link>
                </div>

                {latest.length === 0 ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: 140,
                      color: "var(--text-muted)",
                      gap: 8,
                    }}
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.3 }}>
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    <span style={{ fontSize: 13 }}>No messages yet</span>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {latest.map((msg) => (
                      <Link
                        key={msg._id}
                        href={`/contacts/${msg._id}`}
                        style={{ textDecoration: "none" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "10px 12px",
                            borderRadius: 10,
                            transition: "background 0.15s",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background =
                              "var(--bg-card-hover)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              background:
                                msg.status === "unread"
                                  ? "rgba(249,115,22,0.15)"
                                  : "rgba(255,255,255,0.05)",
                              border: `1px solid ${msg.status === "unread" ? "rgba(249,115,22,0.3)" : "var(--border)"}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 13,
                              fontWeight: 700,
                              color:
                                msg.status === "unread"
                                  ? "var(--brand-orange)"
                                  : "var(--text-muted)",
                              flexShrink: 0,
                            }}
                          >
                            {msg.fullName.charAt(0).toUpperCase()}
                          </div>
                          <div style={{ flex: 1, overflow: "hidden" }}>
                            <div
                              style={{
                                fontSize: 13,
                                fontWeight:
                                  msg.status === "unread" ? 600 : 400,
                                color:
                                  msg.status === "unread"
                                    ? "var(--text-primary)"
                                    : "var(--text-secondary)",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {msg.fullName}
                            </div>
                            <div
                              style={{
                                fontSize: 12,
                                color: "var(--text-muted)",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {msg.subject}
                            </div>
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: "var(--text-muted)",
                              flexShrink: 0,
                            }}
                          >
                            {timeAgo(msg.createdAt)}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card" style={{ padding: 24 }}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 16,
                  color: "var(--text-primary)",
                  letterSpacing: "0.05em",
                  marginBottom: 16,
                }}
              >
                QUICK ACTIONS
              </h3>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contacts" style={{ textDecoration: "none" }}>
                  <button className="btn-ghost" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    View All Messages
                  </button>
                </Link>
                <Link href="/contacts?status=unread" style={{ textDecoration: "none" }}>
                  <button
                    className="btn-ghost"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      borderColor: stats?.unread ? "rgba(249,115,22,0.3)" : undefined,
                      color: stats?.unread ? "var(--brand-orange)" : undefined,
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                    Unread Only
                    {(stats?.unread ?? 0) > 0 && (
                      <span
                        style={{
                          background: "var(--brand-orange)",
                          color: "white",
                          fontSize: 11,
                          fontWeight: 700,
                          padding: "1px 6px",
                          borderRadius: 10,
                        }}
                      >
                        {stats?.unread}
                      </span>
                    )}
                  </button>
                </Link>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

interface Contact {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "read" | "unread";
  createdAt: string;
  updatedAt: string;
}

export default function ContactDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [contact, setContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [adminName, setAdminName] = useState("Admin");
  const [adminEmail, setAdminEmail] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [meRes, contactRes, statsRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch(`/api/contacts/${id}`),
          fetch("/api/contacts/stats"),
        ]);

        if (meRes.status === 401 || contactRes.status === 401) {
          router.push("/login");
          return;
        }

        const meData = await meRes.json();
        const contactData = await contactRes.json();
        const statsData = await statsRes.json();

        if (meData.admin) {
          setAdminName(meData.admin.name);
          setAdminEmail(meData.admin.email);
        }

        if (contactData.contact) {
          setContact(contactData.contact);
        } else {
          router.push("/contacts");
        }

        if (statsData.stats) {
          setUnreadCount(statsData.stats.unread);
        }
      } catch (err) {
        console.error(err);
        router.push("/contacts");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id, router]);

  async function handleDelete() {
    setDeleteLoading(true);
    try {
      await fetch(`/api/contacts/${id}`, { method: "DELETE" });
      router.push("/contacts");
    } catch (err) {
      console.error(err);
      setDeleteLoading(false);
    }
  }

  async function toggleStatus() {
    if (!contact) return;
    const newStatus = contact.status === "unread" ? "read" : "unread";
    try {
      const res = await fetch(`/api/contacts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.contact) {
        setContact(data.contact);
      }
    } catch (err) {
      console.error(err);
    }
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar adminName={adminName} adminEmail={adminEmail} unreadCount={unreadCount} />

      <main style={{ flex: 1, marginLeft: 260, padding: "36px 40px" }}>
        <TopBar title="MESSAGE DETAIL" subtitle="Contact form submission details">
          <Link href="/contacts">
            <button className="btn-ghost" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
              </svg>
              Back to Messages
            </button>
          </Link>
        </TopBar>

        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, gap: 12, color: "var(--text-muted)" }}>
            <div className="spinner" />
            Loading message...
          </div>
        ) : !contact ? null : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
            {/* Main message card */}
            <div>
              <div className="card" style={{ padding: 32, marginBottom: 20 }}>
                {/* Header */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, gap: 16, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%",
                      background: "linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.05))",
                      border: "1px solid rgba(249,115,22,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-display)", fontSize: 24,
                      color: "var(--brand-orange)",
                    }}>
                      {contact.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--text-primary)", letterSpacing: "0.05em", marginBottom: 4 }}>
                        {contact.fullName}
                      </h2>
                      <span className={contact.status === "unread" ? "badge-unread" : "badge-read"}
                        style={{ padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                        {contact.status === "unread" ? "● Unread" : "✓ Read"}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn-ghost" onClick={toggleStatus} style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                      {contact.status === "unread" ? (
                        <><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>Mark as Read</>
                      ) : (
                        <><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" /></svg>Mark as Unread</>
                      )}
                    </button>
                    <button className="btn-danger" onClick={() => setDeleteModal(true)} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>

                {/* Subject */}
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 8 }}>
                    Subject
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)" }}>
                    {contact.subject}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: "var(--border)", marginBottom: 24 }} />

                {/* Message body */}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 12 }}>
                    Message
                  </div>
                  <div style={{
                    fontSize: 15, lineHeight: 1.8, color: "var(--text-secondary)",
                    background: "var(--bg-secondary)", borderRadius: 12, padding: 20,
                    border: "1px solid var(--border)", whiteSpace: "pre-wrap",
                  }}>
                    {contact.message}
                  </div>
                </div>
              </div>

              {/* Reply suggestion */}
              <div className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  Reply via Email
                </div>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 14 }}>
                  Open your email client to reply to this contact directly.
                </p>
                <a
                  href={`mailto:${contact.email}?subject=Re: ${encodeURIComponent(contact.subject)}`}
                  style={{ textDecoration: "none" }}
                >
                  <button className="btn-primary" style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 8, padding: "10px 20px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    Reply to {contact.email}
                  </button>
                </a>
              </div>
            </div>

            {/* Sidebar info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Contact Details */}
              <div className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 20 }}>
                  Contact Info
                </div>
                {[
                  { label: "Full Name", value: contact.fullName, icon: "👤" },
                  { label: "Email", value: contact.email, icon: "✉️" },
                  { label: "Phone", value: contact.phone || "Not provided", icon: "📞" },
                ].map((item) => (
                  <div key={item.label} style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: item.value === "Not provided" ? "var(--text-muted)" : "var(--text-primary)", fontWeight: 500 }}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Meta Info */}
              <div className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 20 }}>
                  Metadata
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, marginBottom: 4 }}>Received On</div>
                  <div style={{ fontSize: 13, color: "var(--text-primary)" }}>{formatDate(contact.createdAt)}</div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, marginBottom: 4 }}>Last Updated</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{formatDate(contact.updatedAt)}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, marginBottom: 4 }}>Message ID</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "monospace", wordBreak: "break-all", background: "var(--bg-secondary)", padding: "6px 10px", borderRadius: 6 }}>
                    {contact._id}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Delete Modal */}
      {deleteModal && (
        <div className="modal-overlay" onClick={() => setDeleteModal(false)}>
          <div className="card modal-content" style={{ padding: 32, maxWidth: 400, width: "90%", margin: 20 }}
            onClick={(e) => e.stopPropagation()}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, color: "#ef4444" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
              </svg>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--text-primary)", letterSpacing: "0.05em", marginBottom: 10 }}>
              DELETE MESSAGE?
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.6, marginBottom: 28 }}>
              This will permanently delete the message from <strong style={{ color: "var(--text-primary)" }}>{contact?.fullName}</strong>. This action cannot be undone.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-ghost" onClick={() => setDeleteModal(false)} style={{ flex: 1 }}>Cancel</button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                style={{
                  flex: 1, padding: "10px 20px", borderRadius: 10, border: "none",
                  background: "#ef4444", color: "white", fontFamily: "var(--font-body)",
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  opacity: deleteLoading ? 0.7 : 1,
                }}
              >
                {deleteLoading ? <><div className="spinner" style={{ width: 16, height: 16 }} />Deleting...</> : "Delete Forever"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

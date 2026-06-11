"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

function ContactsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [adminName, setAdminName] = useState("Admin");
  const [adminEmail, setAdminEmail] = useState("");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [statusFilter, setStatusFilter] = useState(searchParams.get("status") || "");
  const [page, setPage] = useState(1);

  const fetchContacts = useCallback(async (pg = 1, q = search, status = statusFilter) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(pg), limit: "10" });
      if (q) params.set("search", q);
      if (status) params.set("status", status);

      const res = await fetch(`/api/contacts?${params}`);
      if (res.status === 401) { router.push("/login"); return; }
      const data = await res.json();
      setContacts(data.contacts || []);
      setPagination(data.pagination);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [router, search, statusFilter]);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => {
      if (d.admin) { setAdminName(d.admin.name); setAdminEmail(d.admin.email); }
    });
    fetchContacts(1, search, statusFilter);
  }, []);

  async function handleDelete() {
    if (!deleteId) return;
    setDeleteLoading(true);
    try {
      await fetch(`/api/contacts/${deleteId}`, { method: "DELETE" });
      setDeleteId(null);
      fetchContacts(page, search, statusFilter);
    } catch (err) {
      console.error(err);
    } finally {
      setDeleteLoading(false);
    }
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    fetchContacts(1, search, statusFilter);
  }

  function handleStatusFilter(s: string) {
    setStatusFilter(s);
    setPage(1);
    fetchContacts(1, search, s);
  }

  function handlePage(p: number) {
    setPage(p);
    fetchContacts(p, search, statusFilter);
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "numeric",
    });
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar adminName={adminName} adminEmail={adminEmail} unreadCount={unreadCount} />

      <main style={{ flex: 1, marginLeft: 260, padding: "36px 40px" }}>
        <TopBar title="CONTACT MESSAGES" subtitle="All contact form submissions from your website" />

        {/* Toolbar */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
          {/* Search */}
          <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, flex: 1, minWidth: 280 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"
                style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }}>
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <input
                className="input-dark"
                type="text"
                placeholder="Search name, email, subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingLeft: 42, fontSize: 14 }}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ padding: "10px 20px", fontSize: 14 }}>
              Search
            </button>
          </form>

          {/* Status Filter */}
          <div style={{ display: "flex", gap: 6 }}>
            {[
              { val: "", label: "All" },
              { val: "unread", label: "Unread" },
              { val: "read", label: "Read" },
            ].map((f) => (
              <button
                key={f.val}
                onClick={() => handleStatusFilter(f.val)}
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  border: `1px solid ${statusFilter === f.val ? "var(--brand-orange)" : "var(--border)"}`,
                  background: statusFilter === f.val ? "var(--brand-orange-glow)" : "transparent",
                  color: statusFilter === f.val ? "var(--brand-orange)" : "var(--text-secondary)",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontFamily: "var(--font-body)",
                }}
              >
                {f.label}
                {f.val === "unread" && unreadCount > 0 && (
                  <span style={{ marginLeft: 6, background: "var(--brand-orange)", color: "white", fontSize: 10, fontWeight: 700, padding: "1px 5px", borderRadius: 10 }}>
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card" style={{ overflow: "hidden" }}>
          {loading ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200, gap: 12, color: "var(--text-muted)" }}>
              <div className="spinner" />
              Loading messages...
            </div>
          ) : contacts.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 200, color: "var(--text-muted)", gap: 12 }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.2 }}>
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <span>No messages found</span>
              {(search || statusFilter) && (
                <button
                  className="btn-ghost"
                  onClick={() => { setSearch(""); setStatusFilter(""); fetchContacts(1, "", ""); }}
                  style={{ fontSize: 13, padding: "8px 16px" }}
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="table-dark">
                <thead>
                  <tr>
                    <th>Sender</th>
                    <th>Subject</th>
                    <th>Phone</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c) => (
                    <tr key={c._id} style={{ cursor: "pointer" }}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: "50%",
                            background: c.status === "unread" ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.05)",
                            border: `1px solid ${c.status === "unread" ? "rgba(249,115,22,0.3)" : "var(--border)"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 12, fontWeight: 700,
                            color: c.status === "unread" ? "var(--brand-orange)" : "var(--text-muted)",
                            flexShrink: 0,
                          }}>
                            {c.fullName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontWeight: c.status === "unread" ? 600 : 400, color: "var(--text-primary)", fontSize: 13 }}>
                              {c.fullName}
                            </div>
                            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ maxWidth: 200 }}>
                        <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 13 }}>
                          {c.subject}
                        </div>
                      </td>
                      <td style={{ fontSize: 13 }}>{c.phone || "—"}</td>
                      <td style={{ fontSize: 12, whiteSpace: "nowrap" }}>{formatDate(c.createdAt)}</td>
                      <td>
                        <span className={c.status === "unread" ? "badge-unread" : "badge-read"}
                          style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                          {c.status === "unread" ? "● Unread" : "✓ Read"}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <Link href={`/contacts/${c._id}`}>
                            <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                              </svg>
                              View
                            </button>
                          </Link>
                          <button className="btn-danger" style={{ display: "flex", alignItems: "center", gap: 5 }}
                            onClick={() => setDeleteId(c._id)}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderTop: "1px solid var(--border)" }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Showing {((pagination.page - 1) * pagination.limit) + 1}–{Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
              </span>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="btn-ghost" onClick={() => handlePage(page - 1)} disabled={page === 1}
                  style={{ padding: "8px 14px", fontSize: 13, opacity: page === 1 ? 0.4 : 1 }}>
                  ← Prev
                </button>
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                  <button key={p} onClick={() => handlePage(p)}
                    style={{
                      padding: "8px 12px", fontSize: 13, borderRadius: 8, border: "1px solid",
                      borderColor: p === page ? "var(--brand-orange)" : "var(--border)",
                      background: p === page ? "var(--brand-orange-glow)" : "transparent",
                      color: p === page ? "var(--brand-orange)" : "var(--text-secondary)",
                      cursor: "pointer", fontFamily: "var(--font-body)",
                    }}>
                    {p}
                  </button>
                ))}
                <button className="btn-ghost" onClick={() => handlePage(page + 1)} disabled={page === pagination.totalPages}
                  style={{ padding: "8px 14px", fontSize: 13, opacity: page === pagination.totalPages ? 0.4 : 1 }}>
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Delete Modal */}
      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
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
              This action is permanent and cannot be undone. The contact message will be removed from the database.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-ghost" onClick={() => setDeleteId(null)} style={{ flex: 1 }}>
                Cancel
              </button>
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
                {deleteLoading ? <><div className="spinner" style={{ width: 16, height: 16 }} /> Deleting...</> : "Delete Message"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ContactsPage() {
  return (
    <Suspense fallback={<div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: "var(--text-muted)", gap: 12 }}><div className="spinner" />Loading...</div>}>
      <ContactsContent />
    </Suspense>
  );
}

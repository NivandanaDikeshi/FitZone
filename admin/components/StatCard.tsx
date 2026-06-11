interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  badge?: string;
  badgeColor?: string;
}

export default function StatCard({
  title,
  value,
  icon,
  color,
  badge,
  badgeColor,
}: StatCardProps) {
  return (
    <div
      className="card stat-accent"
      style={{
        padding: "24px",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 40px rgba(0,0,0,0.3)`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "";
      }}
    >
      {/* Top accent line via stat-accent class */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${color}, transparent)`,
        }}
      />

      {/* Background icon watermark */}
      <div
        style={{
          position: "absolute",
          right: -10,
          bottom: -10,
          opacity: 0.04,
          transform: "scale(3)",
          color,
        }}
      >
        {icon}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `${color}18`,
            border: `1px solid ${color}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color,
          }}
        >
          {icon}
        </div>
        {badge && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "3px 8px",
              borderRadius: 20,
              background: `${badgeColor || color}18`,
              color: badgeColor || color,
              border: `1px solid ${badgeColor || color}30`,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div
        style={{
          fontSize: 36,
          fontFamily: "var(--font-display)",
          color: "var(--text-primary)",
          letterSpacing: "0.02em",
          lineHeight: 1,
          marginBottom: 6,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12,
          color: "var(--text-muted)",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        {title}
      </div>
    </div>
  );
}

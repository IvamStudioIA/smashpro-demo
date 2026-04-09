interface GoldBoxProps {
  children: React.ReactNode;
  className?: string;
}

export default function GoldBox({ children, className = "" }: GoldBoxProps) {
  return (
    <div
      className={`relative rounded-xl border border-gold/30 bg-gradient-to-br from-gold/10 to-gold/5 p-4 ${className}`}
      style={{
        boxShadow: "0 0 15px rgba(212,175,55,0.1), inset 0 1px 0 rgba(212,175,55,0.15)",
      }}
    >
      {children}
    </div>
  );
}

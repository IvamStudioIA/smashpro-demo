interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
}

const STATUS_STYLES: Record<string, { bg: string; text: string; dot: string }> = {
  activo: { bg: "bg-green-500/10", text: "text-green-400", dot: "bg-green-500" },
  inactivo: { bg: "bg-gray-500/10", text: "text-gray-400", dot: "bg-gray-500" },
  alerta_abandono: { bg: "bg-amber-500/10", text: "text-amber-400", dot: "bg-amber-500" },
  confirmado: { bg: "bg-green-500/10", text: "text-green-400", dot: "bg-green-500" },
  pendiente: { bg: "bg-amber-500/10", text: "text-amber-400", dot: "bg-amber-500" },
  incompleto: { bg: "bg-red-500/10", text: "text-red-400", dot: "bg-red-500" },
};

const LABELS: Record<string, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
  alerta_abandono: "Alerta",
  confirmado: "Confirmado",
  pendiente: "Pendiente",
  incompleto: "Incompleto",
};

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.inactivo;
  const label = LABELS[status] || status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${style.bg} ${style.text} ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {label}
    </span>
  );
}

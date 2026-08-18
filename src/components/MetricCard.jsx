import React from "react";

export const MetricCard = ({
  id,
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "primary",
  onClick,
}) => {
  const variantStyles = {
    primary: {
      iconBg: "bg-indigo-50 text-indigo-600 border border-indigo-100",
      valueColor: "text-slate-900",
    },
    emerald: {
      iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
      valueColor: "text-slate-900",
    },
    amber: {
      iconBg: "bg-amber-50 text-amber-600 border border-amber-100",
      valueColor: "text-slate-900",
    },
    violet: {
      iconBg: "bg-violet-50 text-violet-600 border border-violet-100",
      valueColor: "text-slate-900",
    },
    rose: {
      iconBg: "bg-rose-50 text-rose-600 border border-rose-100",
      valueColor: "text-rose-600",
    },
  };

  const style = variantStyles[variant] || variantStyles.primary;

  return (
    <div
      id={id}
      onClick={onClick}
      className={`bg-white border border-slate-200/80 rounded-xl p-4 shadow-xs transition-all duration-200 ${
        onClick
          ? "cursor-pointer hover:shadow-md hover:border-indigo-200 hover:-translate-y-0.5"
          : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        <div className={`p-2 rounded-lg ${style.iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="mt-3">
        <div className={`text-2xl font-bold font-mono tracking-tight ${style.valueColor}`}>
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 font-medium">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

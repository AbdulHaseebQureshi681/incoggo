"use client";

export default function LoadingSpinner({ text = "Loading...", size = "default" }) {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    default: "w-10 h-10 border-4",
    lg: "w-14 h-14 border-4",
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className={`${sizeClasses[size] || sizeClasses.default} border-primary border-t-transparent rounded-full animate-spin`}
        />
        {text && (
          <p className="text-muted-foreground text-sm animate-pulse">{text}</p>
        )}
      </div>
    </div>
  );
}

export function InlineSpinner({ text, size = "sm" }) {
  const sizeClasses = {
    sm: "w-5 h-5 border-2",
    default: "w-8 h-8 border-3",
  };

  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-3">
        <div
          className={`${sizeClasses[size] || sizeClasses.sm} border-primary border-t-transparent rounded-full animate-spin`}
        />
        {text && (
          <p className="text-muted-foreground text-xs">{text}</p>
        )}
      </div>
    </div>
  );
}

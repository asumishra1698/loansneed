import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

const LoansneedButton: React.FC<ButtonProps> = ({ children, className = "", ...props }) => {
  return (
    <button
      className={`relative overflow-hidden px-6 py-2 rounded text-white font-semibold transition-colors duration-300 focus:outline-none group cursor-pointer ${className}`}
      style={{ backgroundColor: "lab(27% -27.43 22.62)", position: "relative" }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, lab(27% -27.43 22.62) 0%, lab(50% -27.43 22.62) 100%)",
          opacity: 0,
          transform: "translateX(-100%)",
          transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
        }}
        aria-hidden="true"
      />
      <style>{`
        .group:hover span.absolute {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }
      `}</style>
    </button>
  );
};

export default LoansneedButton;

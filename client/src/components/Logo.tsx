import { Link } from "wouter";

interface LogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export default function Logo({ size = "medium", className = "" }: LogoProps) {
  const sizeClasses = {
    small: "h-6 w-6",
    medium: "h-8 w-8",
    large: "h-10 w-10",
  };

  const textClasses = {
    small: "text-lg",
    medium: "text-xl",
    large: "text-2xl",
  };

  return (
    <Link href="/">
      <div className={`flex items-center ${className} cursor-pointer`}>
        <svg
          className={`${sizeClasses[size]} text-primary`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M7,21H3V13H7V21M7,3V11H3V3H7M13,21H9V11H13V21M13,3V9H9V3H13M19,21H15V8H19V21M19,3V6H15V3H19Z"></path>
        </svg>
        <span className={`ml-2 ${textClasses[size]} font-bold text-primary`}>
          AgroLynk
        </span>
      </div>
    </Link>
  );
}

import { useId } from "react";

interface IsayLogoProps {
  className?: string;
  wordmarkClassName?: string;
  size?: "default" | "lg";
  iconOnly?: boolean;
}

export function IsayLogo({
  className = "",
  wordmarkClassName = "text-white",
  size = "default",
  iconOnly = false,
}: IsayLogoProps) {
  const gradientId = useId();
  const iconDim = size === "lg" ? 42 : 34;

  return (
    <div
      className={`inline-flex items-center ${size === "lg" ? "gap-3" : "gap-2.5"} select-none ${className}`}
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="12"
            y1="5"
            x2="26"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6D74F6" />
            <stop offset="52%" stopColor="#9E8DF2" />
            <stop offset="76%" stopColor="#E69297" />
            <stop offset="100%" stopColor="#F39A8B" />
          </linearGradient>
        </defs>

        {/* Stylized open hand matching the Isay brand mark */}
        <path
          d="M11.6 18.8L8.4 13.3C7.6 12 8.1 10.3 9.4 9.6C10.7 8.9 12.3 9.4 13 10.7L15.1 14.5L13.7 8.6C13.4 7.1 14.3 5.7 15.8 5.4C17.2 5.1 18.6 6 18.9 7.4L20.4 14.1L20.7 6.8C20.8 5.3 22 4.2 23.5 4.3C24.9 4.4 26 5.6 25.9 7.1L25.4 15.1L27.8 9.9C28.4 8.6 29.9 8.1 31.2 8.7C32.5 9.3 33 10.8 32.4 12.1L28.7 20.4L32.1 17.5C33.2 16.6 34.9 16.7 35.8 17.9C36.7 19 36.5 20.6 35.4 21.5L28.9 27.9C26.5 31.2 23.4 33.4 19.6 33.4C14.7 33.4 11.4 29.8 11.4 24.4V19.6C11.4 19.3 11.5 19.1 11.6 18.8Z"
          fill={`url(#${gradientId})`}
        />

        {/* White heart centered on the palm */}
        <path
          d="M20.2 26.8C19.9 26.8 19.6 26.7 19.4 26.5C17.4 24.9 15.8 23.5 15.8 21.7C15.8 20.4 16.8 19.4 18 19.4C18.9 19.4 19.7 19.9 20.2 20.6C20.7 19.9 21.5 19.4 22.4 19.4C23.6 19.4 24.6 20.4 24.6 21.7C24.6 23.5 23 24.9 21 26.5C20.8 26.7 20.5 26.8 20.2 26.8Z"
          fill="#FFFFFF"
        />
      </svg>

      {!iconOnly && (
        <span
          className={`${size === "lg" ? "text-[26px]" : "text-[21px]"} font-bold tracking-[-0.02em] ${wordmarkClassName}`}
        >
          I-SAY
        </span>
      )}
    </div>
  );
}

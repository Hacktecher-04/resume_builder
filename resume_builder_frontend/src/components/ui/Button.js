export function Button({ children, className = "", variant = "default", ...props }) {
  let base =
    "px-4 py-2 rounded-2xl font-medium transition-all duration-300 shadow hover:shadow-lg focus:outline-none";

  let variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-gray-300 bg-white hover:bg-gray-100",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

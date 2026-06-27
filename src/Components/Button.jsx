function Button({
  children,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-slate-800 transition ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
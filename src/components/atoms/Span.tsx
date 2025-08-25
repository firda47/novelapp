interface SpanProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3;
}

const Span = ({ children, level = 1 }: SpanProps) => {
  const levelStyles: Record<number, string> = {
    1: "text-gray-700 dark:text-gray-200 font-medium",
    2: "text-gray-500 dark:text-gray-400 font-normal",
    3: "text-gray-400 dark:text-gray-500 italic",
  };

  return (
    <span
      className={`sm:text-xs md:text-sm lg:text-sm  ml-2 ${levelStyles[level]}`}
    >
      {children}
    </span>
  );
};

export default Span;

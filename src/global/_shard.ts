export const getBadgeClasses = (color: string) => {
  const colorMap: Record<string, string> = {
    green: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100",
    blue: "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100",
    purple:
      "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-100",
    gray: "bg-gray-100 dark:bg-[#333] text-gray-800 dark:text-gray-200",
  };
  return colorMap[color] || colorMap.gray;
};

"use client";
import React from "react";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";

export default function NotificationHeader() {
  const pathName = usePathname();
  const notificationStatus = pathName.split("/").pop();
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          <Bell className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {notificationStatus === "unread"
            ? "Unread Notifications"
            : "Notification History"}
        </h2>
      </div>
    </motion.div>
  );
}

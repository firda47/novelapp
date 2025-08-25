"use client";
import { useEffect, useState } from "react";
import Alert, { AlertProps } from "../ui/alert/Alert";
import AlertSettingsDropdown from "./AlertSettingsDropdown";

interface EnhancedAlertProps extends AlertProps {
  alertId: string;
  onMoreClose?: () => void;
}

export default function AlertIntructionText({
  variant,
  title,
  message,
  showLink = false,
  linkHref = "#",
  linkText = "Learn more",
  onClose,
  alertId,
  onMoreClose,
}: EnhancedAlertProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [forceHidden, setForceHidden] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // State untuk loading

  useEffect(() => {
    const fetchHiddenAlerts = async () => {
      try {
        const hiddenAlerts = JSON.parse(
          localStorage.getItem("hiddenAlerts") || "{}"
        );
        setForceHidden(!!hiddenAlerts[alertId]);
      } catch (err) {
        console.error("Failed to parse hiddenAlerts from localStorage", err);
      } finally {
        setIsLoading(false); // Set loading menjadi false setelah selesai
      }
    };

    fetchHiddenAlerts();
  }, [alertId]);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

  const handleForceHide = () => {
    const hiddenAlerts = JSON.parse(
      localStorage.getItem("hiddenAlerts") || "{}"
    );
    hiddenAlerts[alertId] = true;
    localStorage.setItem("hiddenAlerts", JSON.stringify(hiddenAlerts));
    setForceHidden(true);
    closeDropdown();
    onClose?.();
  };

  const handleResetHide = () => {
    const hiddenAlerts = JSON.parse(
      localStorage.getItem("hiddenAlerts") || "{}"
    );
    delete hiddenAlerts[alertId];
    localStorage.setItem("hiddenAlerts", JSON.stringify(hiddenAlerts));
    setForceHidden(false);
    closeDropdown();
  };

  if (forceHidden || isLoading) return null;

  return (
    <Alert
      variant={variant}
      title={title}
      message={message}
      showLink={showLink}
      linkHref={linkHref}
      linkText={linkText}
      // onClose={onClose}
      onMoreOptions={toggleDropdown}
    >
      {onMoreClose && isDropdownOpen && (
        <AlertSettingsDropdown
          onForceHide={handleForceHide}
          onResetHide={handleResetHide}
          onClose={closeDropdown}
        />
      )}
    </Alert>
  );
}

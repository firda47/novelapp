import { DropdownItem } from "../ui/dropdown/DropdownItem";

interface AlertSettingsDropdownProps {
  onForceHide: () => void;
  onResetHide: () => void;
  onClose: () => void;
}

export default function AlertSettingsDropdown({
  onForceHide,
  onResetHide,
  onClose,
}: AlertSettingsDropdownProps) {
  return (
    <div className="absolute right-6 top-12 w-[260px] flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark z-50">
      <div className="px-3 py-2">
        <span className="block font-medium text-gray-700 text-theme-sm dark:text-gray-400">
          Alert Options
        </span>
        <span className="mt-0.5 block text-theme-xs text-gray-500 dark:text-gray-400">
          Customize how this alert appears
        </span>
      </div>

      <ul className="flex flex-col gap-1 pt-2 pb-2 border-b border-gray-200 dark:border-gray-800">
        <li>
          <DropdownItem onItemClick={onForceHide} className="dropdown-item">
            {/* Icon... */} Force Hide This Alert
          </DropdownItem>
        </li>
        <li>
          <DropdownItem onItemClick={onResetHide} className="dropdown-item">
            {/* Icon... */} Reset Hidden Alerts
          </DropdownItem>
        </li>
      </ul>

      <DropdownItem onItemClick={onClose} className="dropdown-item mt-2">
        {/* Icon... */} Close Menu
      </DropdownItem>
    </div>
  );
}

import { useEffect, useState } from "react";
import Toggle from "../components/Toggle";

const STORAGE_KEY = "enableNotifications";

const Settings = () => {
  const [enabled, setEnabled] = useState<boolean>(() => {
    const storedValue = localStorage.getItem(STORAGE_KEY);
    return storedValue ? JSON.parse(storedValue) : false;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enabled));
  }, [enabled]);

  return (
    <div className="settings">
      <h1>Settings</h1>

      <Toggle
        label="Enable notifications"
        value={enabled}
        onChange={setEnabled}
      />
    </div>
  );
};

export default Settings;

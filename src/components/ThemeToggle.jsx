import { useContext } from "react";
import { FloatButton } from "antd";
import { BulbOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggle() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <FloatButton
      icon={<BulbOutlined />}
      type="primary"
      onClick={toggleTheme}
      tooltip="Toggle Theme"
    />
  );
}

export default ThemeToggle;
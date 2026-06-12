import { Empty } from "antd";

function EmptyState() {
  return (
    <div style={{ marginTop: 40, textAlign: "center" }}>
      <Empty description="Search a city or use your location" />
    </div>
  );
}

export default EmptyState;
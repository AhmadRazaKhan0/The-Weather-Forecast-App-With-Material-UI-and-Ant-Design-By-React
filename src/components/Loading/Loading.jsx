import { Spin } from "antd";

function Loading() {
  return (
    <div style={{ textAlign: "center", padding: "40px 0" }}>
      <Spin size="large" />
    </div>
  );
}

export default Loading;
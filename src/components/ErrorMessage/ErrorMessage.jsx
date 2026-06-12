import { Result, Button } from "antd";

function ErrorMessage({ message, onRetry }) {
  return (
    <Result
      status="error"
      title="Something went wrong"
      subTitle={message || "Please try again."}
      extra={
        <Button type="primary" onClick={onRetry}>
          Try Again
        </Button>
      }
    />
  );
}

export default ErrorMessage;
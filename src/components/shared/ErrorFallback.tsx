import { Result } from "antd";
import AppButton from "./AppButton";
import { useNavigate } from "react-router-dom";

const ErrorFallback = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center! justify-center! min-h-screen bg-gray-50">
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        extra={
          <>
            <AppButton
              variant="primary"
              onClick={() => navigate("/")}
              className="w-full"
            >
              Back to Dashboard
            </AppButton>
          </>
        }
      />
    </div>
  );
};

export default ErrorFallback;

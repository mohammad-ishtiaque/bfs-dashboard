import { Component, type ErrorInfo, type ReactNode } from "react";
import AppButton from "./AppButton";
import { Result } from "antd";

interface Props {
    children?: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    private handleReload = () => {
        window.location.reload();
    };

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return (
                <div className="flex items-center justify-center min-h-screen bg-gray-50">
                    <Result
                        status="500"
                        title="Something Went Wrong"
                        subTitle="Sorry, an unexpected error has occurred."
                        extra={
                            <>
                                <AppButton variant="primary" className="w-full!" onClick={this.handleReload}>
                                    Reload Page
                                </AppButton>
                            </>
                        }
                    />
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;

import { Button } from "antd";
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";

function ErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <p className="text-red-600 mb-6 text-lg">
        {error?.message || "Ah! Something went wrong"}
      </p>
      <div className="flex gap-3">
        <Button onClick={resetErrorBoundary} type="default">
          Try Again
        </Button>
        <Button onClick={() => window.location.replace("/")} type="primary">
          Back to Home
        </Button>
      </div>
    </div>
  );
}

export default function ErrorBoundary({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, info) => {
        console.error("Error caught by boundary:", error, info);
      }}
      onReset={() => window.location.reload()}
    >
      {children}
    </ReactErrorBoundary>
  );
}

import { Card, Spin } from "antd";
import { useEffect, useState } from "react";

export default function WhoAmIPage() {
  const [info, setInfo] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      setInfo({
        version: import.meta.env.VITE_APP_VERSION,
        buildDate: import.meta.env.VITE_BUILD_DATE,
        commitHash: import.meta.env.VITE_GIT_COMMIT_HASH,
        commitAuthor: import.meta.env.VITE_GIT_COMMIT_AUTHOR,
        commitDate: import.meta.env.VITE_GIT_COMMIT_DATE,
        commitBranch: import.meta.env.VITE_GIT_BRANCH,
      });
    }, 400);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="p-6 shadow-md rounded-2xl w-full max-w-md bg-white">
        <h1 className="text-2xl font-semibold mb-4 text-gray-800 text-center">
          Project Build Information
        </h1>

        <div className="space-y-4">
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-600">Version</span>
            <span className="text-gray-900">{info.version}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-600">Build Date</span>
            <span className="text-gray-900">{info.buildDate}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-600">Commit Hash</span>
            <span className="text-gray-900">{info.commitHash}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-600">Last Commit By</span>
            <span className="text-gray-900">{info.commitAuthor}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-600">Last Commit Date</span>
            <span className="text-gray-900">{info.commitDate}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-600">Branch</span>
            <span className="text-gray-900">{info.commitBranch}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

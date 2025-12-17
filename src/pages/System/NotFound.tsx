import { Button } from "antd";
import { useNavigate } from "react-router";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center px-4">
      <Button onClick={() => navigate("/")} type="primary">
        Kembali ke Home
      </Button>
    </div>
  );
};

export default NotFoundPage;

import { Outlet } from "react-router";

const index = () => {
  return (
    <div>
      index
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default index;

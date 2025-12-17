import { IconHome } from "@tabler/icons-react";
import { useState } from "react";

const HomePage = () => {
  return (
    <div className="p-4">
      <IconHome />
      Ini Halaman Home
      <div>
        <CrashButton />
      </div>
    </div>
  );
};

function CrashButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error();
  }

  return <button onClick={() => setShouldCrash(true)}>Trigger Error</button>;
}

export default HomePage;

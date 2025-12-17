import StageView from "@/features/stage/StageView";

import init, { add, heavy_compute } from "@/../public/wasm/rust_wasm_demo";
import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    async function initRust() {
      await init();
      console.log(add(2, 3));
      console.log(heavy_compute(1_000_000_000));
    }
    initRust();
  }, []);

  return <StageView />;
};
export default App;

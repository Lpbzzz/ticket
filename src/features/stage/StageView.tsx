import { useEffect } from "react";
import useStage from "@/features/stage/useStage";

const StageView = () => {
  const { init, destroy } = useStage();

  useEffect(() => {
    init();
    return () => {
      destroy();
    };
  }, [destroy, init]);

  return null;
};

export default StageView;

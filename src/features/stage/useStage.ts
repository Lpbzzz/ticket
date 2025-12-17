import { useCallback, useRef } from "react";
import { Group, Leafer } from "leafer-ui";
import createStageApp from "@/features/stage/utils/createApp";
import renderSeats from "@/features/stage/utils/renderSeats";

const useStage = () => {
  const appRef = useRef<Leafer | null>(null);
  const worldRef = useRef<Group | null>(null);

  const init = () => {
    const { app, world } = createStageApp();
    appRef.current = app;
    worldRef.current = world;
    renderSeats(world);
  };

  const destroy = useCallback(() => {
    appRef.current?.destroy();
  }, []);

  return { init, destroy };
};

export default useStage;

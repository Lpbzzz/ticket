import { Group, Leafer } from "leafer-ui";

const createStageApp = () => {
  const app = new Leafer({ view: window, type: "viewport" });

  const world = new Group({
    id: "world",
    draggable: true,
    scale: 1,
    x: 0,
    y: 0,
  });

  app.add(world);

  return { app, world };
};

export default createStageApp;

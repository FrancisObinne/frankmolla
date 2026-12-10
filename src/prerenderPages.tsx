import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";

export const prerenderRoute = (location: string) =>
  renderToString(
    <StaticRouter location={location}>
      <AppContent />
    </StaticRouter>,
  );

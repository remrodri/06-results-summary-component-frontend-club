import { createBrowserRouter } from "react-router-dom";
import ChallengePage from "../pages/ChallengePage/ChallengePage";
import MyVersionPage from "../pages/MyVersionPage/MyVersionPage";

const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <ChallengePage />,
  },
  {
    path: "/my-version",
    element: <MyVersionPage />,
  },
]);

export default AppRouter;

import Home from "../Modules/Home/View/Home";
import Shop from "../Modules/Shop/View/Shop";

const pages = [
  {
    id: "home",
    name: "Home",
    path: "./",
    is_visible: true,
    element: <Home />,
  },
  {
    id: "shop",
    name: "Shop",
    path: "/shop",
    is_visible: true,
    element: <Shop />,
  },
];

export default pages;

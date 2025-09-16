import { Route, Routes } from "react-router-dom";
import pages from "../constants/pagesList";

const EcommerceRouter = () => {
  return (
    <Routes>
      {pages
        .filter((page) => page.is_visible)
        .map((item) => (
          <Route path={item.path} element={item.element} />
        ))}
    </Routes>
  );
};

export default EcommerceRouter;

import { Outlet } from "react-router";
import Header from "./Header";

// THE LAYOUT IS USED TO PUT HEADER IN EACH COMPONENT
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default Layout;
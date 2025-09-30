import { Outlet, useNavigation, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

const Root = () => {
  const navigation = useNavigation();
  const location = useLocation();
  console.log(location);
  console.log(navigation);

  return (
    <div className="w-11/12 mx-auto">
      <Header></Header>
      <p>navigation state : {navigation.state}</p>
      <p>loaction pathname : {location.pathname}</p>

      <div>
        {navigation.state === "loading" ? (
          "############################################################"
        ) : (
          <Outlet></Outlet>
        )}
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Root;

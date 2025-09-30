import { useRouteError, Link } from "react-router-dom";

const NotFound = () => {
  const routeError = useRouteError();
  console.log(routeError);
  return (
    <div className="grid place-items-center h-dvh">
      <div className="bg-red-500 p-10 rounded-lg">
        <h1 className="text-xl font-bold">opps!!!</h1>
        <p>{routeError.status}</p>
        <p>{routeError.statusText || routeError.message}</p>
        {routeError.status === 404 && (
          <div className="">
            <p>go back to root</p>
            <Link to="/"><button className="bg-gray-300 rounded-sm p-2">root</button></Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotFound;

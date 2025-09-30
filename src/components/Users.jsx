import { useLoaderData } from "react-router-dom";
import OneUser from "./OneUser";

const Users = () => {
  const loaderData = useLoaderData();
  return (
    <div>
      <h1 className="text-center text-3xl font-medium my-5">all users available : {loaderData.length}</h1>
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {loaderData.map((element) => (
          <OneUser element={element} key={element.id}></OneUser>
        ))}
      </div>
    </div>
  );
};

export default Users;

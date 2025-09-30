import { useLoaderData } from "react-router-dom";

const OneUserDetails = () => {
  const loaderData = useLoaderData();
  const { id, name, website, phone } = loaderData;
  return (
    <div className="bg-green-500 p-5 rounded-md my-5">
      <h1>id : {id}</h1>
      <h2>{name}</h2>
      <p>{website}</p>
      <p>{phone}</p>
    </div>
  );
};

export default OneUserDetails;

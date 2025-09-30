import { useLoaderData, useNavigate, useParams } from "react-router-dom";

const OnePostDetails = () => {
  const params = useParams();
  console.log(params);
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };
  const loaderData = useLoaderData();
  const { id, body } = loaderData;
  return (
    <div className="bg-blue-400 p-5 my-5 rounded-md">
      <h1>id : {id}</h1>
      <p>{body}</p>
      <button onClick={handleGoBack} className="bg-red-500 p-1 rounded-sm">
        Go back via event handler
      </button>
    </div>
  );
};

export default OnePostDetails;

import { Link, useNavigate } from "react-router-dom";

const OnePost = ({ element }) => {
  const navigate = useNavigate();
  const handleSeeDetails = () => {
    navigate(`/post/${id}`);
  };
  const { id, title } = element;
  return (
    <div className="bg-gray-300 rounded-sm p-5">
      <h1>id: {id}</h1>
      <h2>{title.slice(0, 22)}</h2>
      <Link to={`/post/${id}`}>
        <button className="bg-blue-500 p-1 rounded-sm">
          See Details by link
        </button>
      </Link>
      <button onClick={handleSeeDetails} className="bg-red-500 p-1 rouonded-sm my-3">
        Details via event handler
      </button>
    </div>
  );
};

export default OnePost;

import { Link } from "react-router-dom";
const OneUser = ({ element }) => {
  const { id, username } = element;
  return (
    <div className="bg-gray-300 p-5 rounded-md">
      <h1>id : {id}</h1>
      <h2>{username}</h2>
      <Link to={`/user/${id}`}>
        <button className="bg-green-500 rounded-sm p-1">
          show details by link
        </button>
      </Link>
    </div>
  );
};

export default OneUser;

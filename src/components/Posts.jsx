import { useLoaderData } from "react-router-dom";
import OnePost from "./OnePost";

const Posts = () => {
  const loaderData = useLoaderData();
  return (
    <div>
      <h1 className="text-center text-3xl font-medium my-5">
        all posts available : {loaderData.length}
      </h1>
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {loaderData.map((element) => (
          <OnePost element={element} key={element.id}></OnePost>
        ))}
      </div>
    </div>
  );
};

export default Posts;

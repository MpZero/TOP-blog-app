import FetchData from "../src/FetchData";

import { useParams } from "react-router";

export default function GetPostId() {
  const { id } = useParams();
  console.log(`App2`, id);

  return (
    <>
      <h1>test</h1>
      <FetchData id={id} />
    </>
  );
}

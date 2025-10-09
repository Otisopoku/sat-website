import { useEffect, useState } from "react";
import apiClient from "./api/apiClient";

const App = () => {
  const [data, setData] = useState();
  useEffect(() => {
    apiClient
      .get("/")
      .then((res) => {
        setData(res.data.status);
      })
      .catch((err) => console.log(err));
  }, []);
  return <div>{data}</div>;
};

export default App;

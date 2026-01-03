import { useState, useEffect } from "react";
import PageItem from "./PageItem";

const PageDetails = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const jsonData = await response.json();
      setData(jsonData);
    };
    fetchData();
  }, []);

  return (
    <div>
      {data.map(item => (
        <PageItem key={item.id} details={item} />
      ))}
    </div>
  );
};

export default PageDetails;

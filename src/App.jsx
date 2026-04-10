import React, { useEffect, useState } from "react";
import Fetcher from "./components/Fetcher";
import Posts from "./components/Posts";

function App() {
  const [data, setData] = useState(null);
  const [items, setItems] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    async function getData() {
      try {
        setIsFetching(true);
        const res = await fetch(data);
        const d = await res.json();
        setItems(d);
      } catch (err) {
        setIsFetching(false);
        console.log("Failed");
      } finally {
        setIsFetching(false);
      }
    }
    getData();
  }, [data]);

  return (
    <section className="py-10 px-20">
      <h1 className="font-semibold text-4xl">Post Fetcher</h1>
      <p className="text-gray-500 mb-7">
        Enter a URL to fetch and display posts
      </p>
      <Fetcher
        setData={setData}
        isFetching={isFetching}
        setIsFetching={setIsFetching}
      />
      <Posts posts={items} />
    </section>
  );
}

export default App;

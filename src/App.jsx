import React, { useEffect, useRef, useState } from "react";
import Fetcher from "./components/Fetcher";
import Posts from "./components/Posts";

function App() {
  const [data, setData] = useState(null);
  const [items, setItems] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);
  const lastUrlRef = useRef(null);

  useEffect(() => {
    if (!data) return;
    async function getData() {
      try {
        setIsFetching(true);
        setError(null);
        const res = await fetch(data);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        const d = await res.json();
        setItems(d);
      } catch (err) {
        setError(err.message);
        setIsFetching(false);
        setItems(null);
      } finally {
        setIsFetching(false);
      }
    }
    getData();
  }, [data]);

  const handleRetry = () => {
    if (lastUrlRef.current) {
      setData(lastUrlRef.current);
    }
  };

  const handleSetData = (url) => {
    lastUrlRef.current = url;
    setData(url);
  };

  return (
    <section className="py-10 px-20">
      <h1 className="font-semibold text-4xl">Post Fetcher</h1>
      <p className="text-gray-500 mb-7">
        Enter a URL to fetch and display posts
      </p>
      <Fetcher
        setData={handleSetData}
        isFetching={isFetching}
        onRetry={handleRetry}
      />
      <Posts posts={items} />
    </section>
  );
}

export default App;

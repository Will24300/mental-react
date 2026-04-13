import React, { useState } from "react";

function Fetcher({ setData, isFetching, onRetry }) {
  const [inputValue, setInputValue] = useState("");
  const handleClick = () => {
    onRetry();
  };
  const submitUrl = (formData) => {
    const url = formData.get("url");
    setData(url);
  };
  return (
    <div className="border-2 border-gray-200 rounded-3xl p-5 w-6/7">
      <h2 className="font-semibold text-2xl">Fetch Posts</h2>
      <p className="text-gray-500 mb-4">
        Enter the API endpoint URL to fetch posts from
      </p>
      <form
        className="w-full flex justify-start items-center gap-5"
        action={submitUrl}
      >
        <input
          type="text"
          placeholder="Enter URL"
          className="border w-3/4 py-1.5 pl-3 rounded-2xl"
          // value={inputValue}
          // onChange={(e) => setInputValue(e.currentTarget.value)}
          name="url"
        />
        <button
          className="bg-black text-white py-2 px-5 rounded-2xl cursor-pointer"
          type="submit"
        >
          {isFetching ? "Loading..." : "Fetch"}
        </button>
        <button
          className="border rounded-2xl py-2 px-5 cursor-pointer"
          onClick={handleClick}
          type="button"
          disabled={isFetching}
        >
          Refresh
        </button>
      </form>
    </div>
  );
}

export default Fetcher;

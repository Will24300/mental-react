import React, { useState } from "react";

function Posts({ posts }) {
  const [pageNumber, setPageNumber] = useState(1);
  const [counter, setCounter] = useState(10);
  const [prevCounter, setPrevCounter] = useState(0);
  let filteredPosts;
  if (posts) {
    filteredPosts = posts.filter(
      (post) => post.id > prevCounter && post.id <= counter,
    );
  }

  const handleNext = () => {
    setPrevCounter(counter);
    setPageNumber((prev) => prev + 1);
    setCounter((prev) => prev + 10);
  };
  const handlePrev = () => {
    setCounter((prev) => {
      const newCounter = prev - 10;
      setPrevCounter(newCounter - 10);
      return newCounter;
    });
    setPageNumber((prev) => prev - 1);
  };

  return (
    <section className="mt-10">
      {posts && (
        <>
          <div>
            <div className="flex justify-between items-center">
              <h1 className="font-semibold">Posts ({posts.length})</h1>
              <div className="flex justify-between items-center gap-5">
                <button
                  // className="border border-gray-400 py-1 px-5 cursor-pointer rounded"
                  className={
                    pageNumber < 2
                      ? "hidden"
                      : "block border border-gray-400 py-1 px-5 cursor-pointer rounded"
                  }
                  onClick={handlePrev}
                >
                  ← Previous
                </button>
                <p className="text-gray-400">
                  Page {pageNumber} of {posts.length / 10}
                </p>
                <button
                  // className="border border-gray-400 py-1 px-5 cursor-pointer rounded"
                  className={
                    pageNumber > 9
                      ? "hidden"
                      : "block border border-gray-400 py-1 px-5 cursor-pointer rounded"
                  }
                  onClick={handleNext}
                >
                  Next →
                </button>
              </div>
            </div>
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="border-2 border-gray-200 p-5 rounded-2xl mt-5"
              >
                <h2 className="font-semibold mb-3">{post.title}</h2>
                <p className="text-gray-600 mb-5">
                  Post ID: {post.id} | User ID: {post.userId}
                </p>
                <p className="text-gray-600">{post.body}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Posts;

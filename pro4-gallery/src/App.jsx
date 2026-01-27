import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {

  //   API se aane wala data store karne ke liye
  const [userData, setUserData] = useState([]);

  //   Page number (pagination ke liye)
  const [index, setIndex] = useState(1);

  //   Loading state – data aate time "Loading..." dikhane ke liye
  const [loading, setLoading] = useState(false);

  //   Error handle karne ke liye (agar API fail ho)
  const [error, setError] = useState(null);

  //    Maximum page limit
  const MAX_PAGE = 5;

  //   API call function
  const getData = async () => {
    try {
      setLoading(true);      // data fetch hone se pehle loading true
      setError(null);        // purana error clear

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=15`
      );

      setUserData(response.data); // API data state me store
    } catch (err) {
      setError("Failed to load images 😢"); // error message
    } finally {
      setLoading(false); // chahe success ho ya error, loading band
    }
  };

  //  Jab bhi index change ho, API dobara call ho
  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="bg-black text-white min-h-screen p-6">

      {/*    Loading message */}
      {loading && (
        <h3 className="text-gray-400 text-sm text-center mt-20">
          Loading images...
        </h3>
      )}

      {/*  Error message */}
      {error && (
        <h3 className="text-red-500 text-sm text-center mt-20">
          {error}
        </h3>
      )}

      {/*  Image Grid */}
      <div className="flex flex-wrap justify-center gap-6">
        {!loading &&
          userData.map((user) => (
            <div
              key={user.id} // unique key dena zaroori hota hai
              className="text-center hover:scale-105 transition-transform duration-300"
            >
              {/* 👉 New tab me image open hogi */}
              <a
                href={user.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="h-60 w-60 border border-gray-700 rounded-xl overflow-hidden">
                  <img
                    className="h-full w-full object-cover"
                    src={user.download_url}
                    alt={user.author}
                  />
                </div>

                {/*  Author ka naam */}
                <h2 className="text-sm font-semibold mt-2 text-gray-300">
                  {user.author}
                </h2>
              </a>
            </div>
          ))}
      </div>

      {/*  Pagination Controls */}
      <div className="flex justify-center items-center gap-6 mt-8">

        {/*  Previous Button */}
        <button
          onClick={() => setIndex((prev) => prev - 1)}
          disabled={index === 1} // page 1 se pehle nahi ja sakte
          className="bg-purple-800 px-5 py-2 rounded disabled:opacity-50 hover:scale-105 transition"
        >
          Previous
        </button>

        {/*  Current Page Number */}
        <span className="text-lg font-bold">
          Page {index}
        </span>

        {/*  Next Button */}
        <button
          onClick={() => setIndex((prev) => prev + 1)}
          disabled={index === MAX_PAGE} // max page ke baad disable
          className="bg-purple-800 px-5 py-2 rounded disabled:opacity-50 hover:scale-105 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

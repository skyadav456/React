import React from "react";

export default function Counter({ count, setCount }) {
  return (
    <div className="mt-4 p-4 ">
      <h2 className=" text-xl font-bold mb-4"> Child Count: {count}</h2>

      <div className=" flex justify-center gap-4">
      <button onClick={() => setCount(count + 1)}
        className=" bg-blue-400 text-white rounded-lg px-2 py-2 hover:bg-blue-600">
        Increase
      </button>

      <button onClick={() => {
        if (count > 0) {
          setCount(count - 1);
        }
      }} className=" bg-red-400 text-white rounded-lg px-2 py-2 hover:bg-red-600">
        Decrease
      </button >
      </div>
    </div>
  );
}
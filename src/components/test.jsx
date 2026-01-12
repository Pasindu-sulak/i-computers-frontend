import { useState } from "react";

export default function Testpage() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="w-full h-full bg-amber-200 flex justify-center items-center relative">
      <button
        onClick={() => {
          setIsVisible(!isVisible);
        }}
        className="w-[50px] h-[50px] bg-red-500 text-white absolute top-5 right-5"
      >
        {isVisible ? "X" : "O"}
      </button>

      {isVisible && (
        <div className="w-[500px] h-[500px] bg-white flex justify-center items-center flex-col">
          <h1 className="text-[100px]">{count}</h1>

          <div className="w-full h-[100px]  flex justify-around items-center gap-2 ">
            <button
              onClick={() => {
                setCount(count + 1);
              }}
              className="bg-green-500 text-white w-[200px] h-[90px]"
            >
              Increment
            </button>

            <button
              onClick={() => {
                setCount(count - 1);
              }}
              className="bg-red-500 text-white w-[200px] h-[90px]"
            >
              Decrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import Answer from "./Answer";

export default function CounterButtons() {
  const [count, setCount] = useState(0);

  if (count < 0) {
    setCount(0);
  } else if (count > 10) {
    setCount(10);
  }

  const handleTambah = () => {
    setCount(count + 1);
  };
  const handleKurang = () => {
    setCount(count - 1);
  };

  return (
    <div className="flex h-screen justify-center items-center gap-4 p-4">
      <div className="flex gap-4">
        <button
          className="px-4 py-2 bg-slate-500 text-white rounded-lg cursor-pointer"
          onClick={handleKurang}
        >
          -
        </button>
        <Answer angka={count} />
        <button
          className="px-4 py-2 bg-pink-500 text-white rounded-lg cursor-pointer"
          onClick={handleTambah}
        >
          +
        </button>
      </div>
    </div>
  );
}

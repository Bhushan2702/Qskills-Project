import { useState, useCallback, useEffect } from "react";
import Navbar from "../components/Navbar";

function RandomGenerator() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto mt-10 p-5">

        <h1 className="text-3xl font-bold mb-5">
          Random String Generator
        </h1>

        <input
          type="number"
          value={length}
          min="1"
          max="50"
          onChange={(e) =>
            setLength(Number(e.target.value))
          }
          className="border p-2 w-full"
        />

        <button
          onClick={generateString}
          className="bg-blue-500 text-white px-4 py-2 mt-4"
        >
          Generate
        </button>

        <div className="mt-5 p-4 border rounded">
          {randomString}
        </div>

      </div>
    </>
  );
}

export default RandomGenerator;
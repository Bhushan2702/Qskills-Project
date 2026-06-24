import { useState } from "react";
import Navbar from "../components/Navbar";

function Translator() {

//   const [text, setText] = useState("");
//   const [translated, setTranslated] =
//     useState("");

//   const [language, setLanguage] =
//     useState("es");

//  const translateText = async () => {
//   try {
//     const response = await fetch(
//       "https://google-api31.p.rapidapi.com/",
//       {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           "X-RapidAPI-Key":
//             import.meta.env.VITE_RAPID_API_KEY,
//           "X-RapidAPI-Host":
//             "google-api31.p.rapidapi.com",
//         },
//         body: JSON.stringify({
//           text: text,
//           to: language,
//         }),
//       }
//     );

//     const data = await response.json();

//     console.log("Status:", response.status);
//     console.log(JSON.stringify(data, null, 2));

//   } catch (error) {
//     console.log(error);
//   }
// };
const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("es");

  const translateText = async () => {
    const url = "https://deep-translate1.p.rapidapi.com/language/translate/v2";
    const options = {
      method: "POST",
      headers: {  
        "x-rapidapi-key": import.meta.env.VITE_RAPID_API_KEY,
        "x-rapidapi-host": "deep-translate1.p.rapidapi.com",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: text,
        source: "en",
        target: language,
      }),
    };

    try {
      const response = await fetch(url, options);
      const result = await response.text();
      console.log(result);
      setTranslated(JSON.parse(result).data.translations.translatedText);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <Navbar />
<div className="max-w-xl mx-auto p-5" style={{ marginTop: "100px" }}>
        <h1 className="text-3xl font-bold mb-4">Text Translator</h1>

        <textarea
          rows="5"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border w-full p-3"
          placeholder="Enter English Text"
        />

        <select
          className="border p-2 mt-4 w-full"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="hi">Hindi</option>
          <option value="ja">Japanese</option>
        </select>

        <button
          onClick={translateText}
          className="bg-green-500 text-white px-4 py-2 mt-4"
        >
          Translate
        </button>

        <div className="border p-4 mt-5 rounded">{translated}</div>
      </div>
      {/* <div className="max-w-xl mx-auto p-5">

        <h1 className="text-3xl font-bold mb-4">
          Text Translator
        </h1>

        <textarea
          rows="5"
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          className="border w-full p-3"
          placeholder="Enter English Text"
        />

        <select
          className="border p-2 mt-4 w-full"
          value={language}
          onChange={(e) =>
            setLanguage(e.target.value)
          }
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="hi">Hindi</option>
          <option value="ja">Japanese</option>
        </select>

        <button
          onClick={translateText}
          className="bg-green-500 text-white px-4 py-2 mt-4"
        >
          Translate
        </button>

        <div className="border p-4 mt-5 rounded">
          {translated}
        </div>

      </div> */}
    </>
  );
}

export default Translator;
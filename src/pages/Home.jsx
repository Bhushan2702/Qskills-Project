import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="p-10 text-center">
        <h1 className="text-4xl font-bold">
          React Mini Project
        </h1>

        <p className="mt-4">
          Translator + Random String Generator
        </p>
      </div>
    </>
  );
}

export default Home;
import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [advice, setAdvice] = useState('');
  const baseUrl = "	https://api.adviceslip.com/advice";

  useEffect(() => {
    getAdvice();
  });

  async function getAdvice() {
    const data = await axios.get(baseUrl);

    if (data.status === 200) {
      const {
        slip: { advice },
      } = await data.data;
      setAdvice(advice);
    }
  }

  return (
    <>
      <div className="app flex items-center justify-center h-screen ">
        <div className="card flex items-center justify-center flex-col gap-4 text-center cursor-pointer hover:-translate-y-1 bg-white px-4 py-2 w-[80%] md:w-1/2 rounded-lg min-h-37.5  hover:shadow-sm duration-500 transition-all">
          <h1 className="text-[18px] font-semibold">{advice}</h1>
          <button onClick={()=>getAdvice()} className="px-4 py-2 bg-green-600 text-white duration-500 transition-all hover:bg-green-700 rounded cursor-pointer">
            Get Me A Advice !
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

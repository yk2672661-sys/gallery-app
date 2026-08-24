import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [userData, setuserdata] = useState([]);
  const [index, setindex] = useState(1)
  let getdata = async () => {
    let respose = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=15`,
    );
    setuserdata(respose.data);
  };

  useEffect(function () {
    getdata();
  }, [index]);

  let printData = <h3 className="text-gray-200">Loading...</h3>;
  if (userData.length > 0) {
    printData = userData.map((elem, idx) => {
      return (
        <div key={idx} target="_blank" className="m-10">
          <a href={elem.url}>
            <div className="h-40 w-44 rounded-xl overflow-hidden">
              <img
                className="h-full object-cover w-full"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h2>{elem.author}</h2>
          </a>
        </div>
      );
    });
  }
  return (
    <div>
      <div className="flex flex-wrap gap-10">{printData}</div>
      <div className="flex justify-center gap-10 p-4">
        <button onClick={() => {
          if(index>1){
            setindex(index - 1)
            setuserdata([])
          }
        }} className="bg-amber-600 text-black text-lg font-bold rounded-xl cursor-pointer p-4">prev</button>
        <button onClick={() => {
          setuserdata([])
          setindex(index + 1)
        }} className="bg-amber-600 text-black text-lg font-bold rounded-xl cursor-pointer p-4">next</button>
      </div>
    </div>
  );
};

export default App;

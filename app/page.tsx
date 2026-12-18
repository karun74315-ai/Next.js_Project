import Image from "next/image";

import {generateText} from "@/app/Actions/aiAction";

export default function Home() {
  return (
    <main  className="flex w-screen min-h-screen flex-col items-center justify-between px-20 py-6"> 
     

     <div className="input-area fixed bottom-6 px-24 py-2 flex items-center justify-between w-full bg-white text-black">

      <input type="text"
      placeholder="Type text here!!!!" 
      className=" border p-2 rounded-md w-[80%] outline-none" />
      <button className="bg-neutral-700 text-white p-3 rounded-md ml-4 w-[18%] cursor-grabbing">
         Click me !!!
      </button>
     </div>


    </main> 

  );
}

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { dislikeAdd, likeAdd, resets } from "./redux/features/like-dislike/likeDislike";

function App() {
  const { like, dislike } = useSelector(state => state.likeDislike);
  const dispatch = useDispatch();
  const handleLike = () => {
    dispatch(likeAdd());
  };

  const handleDislike = () =>{
    dispatch(dislikeAdd())
  }

  return (
    <div className="flex items-center justify-center w-full h-screen bg-gray-100">
      <div className="w-[300px] h-auto p-5 rounded-sm shadow-2xl bg-white">
        <h4 className="text-center text-[18px] font-semibold pb-4">
          Like/Dislike App
        </h4>
        <div className="pb-4">
          <p className="text-[14px] font-normal">
            Like: <span className="text-green-600">{like}</span>
          </p>
          <p className="text-[14px] font-normal">
            Dislike: <span className="text-red-600">{dislike}</span>
          </p>
        </div>
        <div>
          <button
            onClick={handleLike}
            className="px-5 py-2 rounded-sm bg-green-600 text-white mr-3 cursor-pointer"
          >
            Like
          </button>
          <button
            onClick={handleDislike}
            className="px-5 py-2 rounded-sm mr-3 bg-red-600 text-white cursor-pointer"
          >
            Dislike
          </button>
          <button
            onClick={() => dispatch(resets())}
            className="px-5 py-2 rounded-sm bg-gray-600 text-white cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

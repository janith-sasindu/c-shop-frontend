export default function Test() {
  let count = 0;
  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-[400px] h-[300px] shadow-2xl ">
        <button className="w-[100px] h-[50px] bg-red-600 text-white text-center">
          Decrement
        </button>
      </div>
    </div>
  );
}

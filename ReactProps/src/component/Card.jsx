export default function Card({image, name, age}) {
  return (
    <div className="w-52 bg-white rounded-md overflow-hidden shadow-lg">
      <div className="w-full h-32 bg-sky-200">
        <img
          src={image}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="w-full p-3">
        <h3>Name: {name}</h3>
        <h5>Age: {age}</h5>
        <button className="px-3 py-1 text-xs text-white bg-blue-500 rounded-md">
          Add Friend
        </button>
      </div>
    </div>
  );
}
import { studentData } from "../data/studentData";

function Rating() {
  const { rating } = studentData;

  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-8">Reyting</h1>

      <div className="bg-white p-10 rounded-2xl shadow-sm text-center max-w-2xl mx-auto">
        <div className="text-7xl font-black text-blue-600 mb-4">
          {rating.place}
        </div>
        
        <p className="text-2xl mb-2">o‘rin</p>
        <p className="text-gray-600 mb-6">
          Jami {rating.totalStudents} talaba ichida
        </p>

        <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full">
          O‘tgan haftaga nisbatan {rating.change}
        </div>
      </div>
    </div>
  );
}

export default Rating;
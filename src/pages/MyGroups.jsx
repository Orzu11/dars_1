import { studentData } from "../data/studentData";

function MyGroups() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-8">Mening guruhlarim</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studentData.groups.map(group => (
          <div key={group.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg mb-2">{group.name}</h3>
            <p className="text-gray-600 mb-4">Ustoz: {group.teacher}</p>
            
            <div className="mb-4">
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full" 
                  style={{ width: `${group.progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-right mt-1">{group.progress}% yakunlangan</p>
            </div>
            
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
              Kirish
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyGroups;
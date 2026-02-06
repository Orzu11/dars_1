import { studentData } from "../data/studentData";
import StatCard from "../components/StatCard";

function Statistics() {
  const { statistics } = studentData;

  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-8">Mening ko‘rsatkichlarim</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Umumiy darslar" 
          value={statistics.totalLessons} 
          icon="" 
        />
        <StatCard 
          title="Tugatilgan darslar" 
          value={statistics.completedLessons} 
          icon="✅" 
        />
        <StatCard 
          title="O‘qilgan soatlar" 
          value={statistics.totalHours} 
          icon="" 
        />
        <StatCard 
          title="O‘rtacha baho" 
          value={`${statistics.averageScore}%`} 
          icon="" 
        />
      </div>
    </div>
  );
}

export default Statistics;
import { useEffect, useState } from "react";

export default function Admin() {

  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admissions")
      .then(res => res.json())
      .then(data => setAdmissions(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl bg-gray-200 font-bold mb-6">Admissions Data</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Course</th>
          </tr>
        </thead>

        <tbody>
          {admissions.map((item, index) => (
            <tr key={index}>
              <td className="p-2 border">{item.name}</td>
              <td className="p-2 border">{item.phone}</td>
              <td className="p-2 border">{item.email}</td>
              <td className="p-2 border">{item.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
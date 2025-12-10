const Task_1 = () => {
  const profilemaking = [
    {
      ProfileImage:"./image/pic.jpg",
      Name: "Safrin",
      Age: 20,
      Gender: "Female",
      Dob: "05-05-2005",
      Country: "India",
      State: "Tamil Nadu",
      City: "Madurai",

      Degree: "BSc IT",
      Institute: "SLA",

      Frontend: "HTML, CSS, JavaScript, Bootstrap, Tailwind, SQL",
      Backend: "Node.js, React.js",

      Role: "MERN Full Stack Developer",
      YearofWorking: 2025,
      Company: "Zoho",
    },
  ];

  return (
    <>
      {profilemaking.map((e, i) => (
        <div
          key={i}
          className="min-h-screen bg-gray-100 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
            {/* Header */}
            <div className="text-center mb-4">
              <h1 className="text-2xl font-bold text-gray-800">{e.Name}</h1>
              <p className="text-sm text-gray-600">{e.Role}</p>
            </div>

            <hr className="my-4" />

            {/* Personal Info */}
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-gray-700 mb-2">
                Personal Details
              </h2>
              <p className="text-sm">Age: {e.Age}</p>
              <p className="text-sm">Gender: {e.Gender}</p>
              <p className="text-sm">DOB: {e.Dob}</p>
              <p className="text-sm">
                Location: {e.City}, {e.State}, {e.Country}
              </p>
            </div>

            {/* Education */}
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-gray-700 mb-2">
                Education
              </h2>
              <p className="text-sm font-medium">{e.Degree}</p>
              <p className="text-sm text-gray-600">{e.Institute}</p>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-gray-700 mb-2">
                Technical Skills
              </h2>
              <p className="text-sm">
                <span className="font-medium">Frontend:</span> {e.Frontend}
              </p>
              <p className="text-sm">
                <span className="font-medium">Backend:</span> {e.Backend}
              </p>
            </div>

            {/* Career Goal */}
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="text-sm font-semibold text-blue-700 mb-1">
                Career Goal
              </h2>
              <p className="text-sm">Target Company: {e.Company}</p>
              <p className="text-sm">Target Year: {e.YearofWorking}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Task_1;

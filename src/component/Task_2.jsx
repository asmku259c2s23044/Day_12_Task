const Task_2 = () => {
  const profileMaking = [
    {
      profileImage: "/image/pic.jpg",
      Name: "Safrinbanu k",
      Age: 20,
      Gender: "Female",
      Dob: "05-05-2005",
      City: "Chennai",
      State: "TamilNadu",
      Country: "India",

      Degree: "Bsc IT",
      Institute: "SLA",

      Frontend: "HTML, CSS, JS, Bootstrap, Tailwind, SQL",
      Backend: "React, Node ",

      Role: "Mern FullStack",
      YearOfWorking: "2025",
      Company: "ZOHO",
    },
  ];

  return (
    <>
      {profileMaking.map((e) => (
        <div className="bg-gray-100 min-h-screen py-10 px-4">
          <main className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
            <header className="flex items-center gap-6">
              <img
                src={e.profileImage}
                alt="profile"
                className="w-28 h-28 rounded-full ring-4 ring-indigo-200 object-cover"
              />

              <div className="flex-1">
                <h1 className="text-3xl font-bold">{e.Name}</h1>
                <p className="text-gray-600 text-sm">
                  MERN FullStack Developer
                </p>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-700">
                  <span>Age: {e.Age}</span>
                  <span>DOB: {e.Dob}</span>
                  <span>
                    Location: {e.City}, {e.State}, {e.Country}
                  </span>
                </div>
              </div>
            </header>

            <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <aside className="space-y-4 md:col-span-1">
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <h2 className="font-semibold text-indigo-700 text-sm">
                    Personal Details
                  </h2>
                  <ul className="mt-2 text-sm text-gray-700 space-y-1">
                    <li>
                      <strong>Name:</strong> {e.Name}
                    </li>
                    <li>
                      <strong>Age:</strong> {e.Age}
                    </li>
                    <li>
                      <strong>Gender:</strong> {e.Gender}
                    </li>
                    <li>
                      <strong>DOB:</strong> {e.Dob}
                    </li>
                    <li>
                      <strong>City:</strong> {e.City}
                    </li>
                    <li>
                      <strong>State:</strong> {e.State}
                    </li>
                    <li>
                      <strong>Country:</strong> {e.Country}
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-white rounded-lg border">
                  <h2 className="font-semibold text-sm">Education</h2>
                  <p className="text-sm mt-2">
                    <strong>Degree:</strong> {e.Degree}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Institute:</strong> {e.Institute}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-lg border">
                  <h2 className="font-semibold text-sm">
                    Professional Details
                  </h2>
                  <p className="text-sm mt-2">
                    <strong>Role:</strong> {e.Role}
                  </p>
                  <p className="text-sm">
                    <strong>Year:</strong> {e.YearOfWorking}
                  </p>
                  <p className="text-sm">
                    <strong>Company:</strong> {e.Company}
                  </p>
                </div>
              </aside>

              <div className="md:col-span-2 space-y-6">
                <section className="p-4 border rounded-lg">
                  <h2 className="text-lg font-semibold">Summary</h2>
                  <p className="mt-2 text-sm text-gray-700">
                    MERN FullStack developer with strong interest in building
                    responsive web applications using React, Node.
                  </p>
                </section>

                <section className="p-4 border rounded-lg">
                  <h2 className="text-lg font-semibold">Skills</h2>
                  <p className="mt-3 text-sm">
                    <strong>Frontend:</strong> {e.Frontend}
                  </p>
                  <p className="mt-1 text-sm">
                    <strong>Backend:</strong> {e.Backend}
                  </p>
                </section>

                <section className="p-4 border rounded-lg">
                  <h2 className="text-lg font-semibold">Projects</h2>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    <li>✔ Trackking Mapping Location Alert System</li>
                    <li>✔ Mood Trackers</li>
                    <li>✔ Face Attendance</li>
                  </ul>
                </section>

                <section className="p-4 border rounded-lg">
                  <h2 className="text-lg font-semibold">Experience</h2>
                  <p className="mt-2 text-sm text-gray-700">
                    Worked at ZOHO (2025) as a MERN Developer.
                  </p>
                </section>
              </div>
            </section>
          </main>
        </div>
      ))}
    </>
  );
};

export default Task_2;

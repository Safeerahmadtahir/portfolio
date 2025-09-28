const About = () => {
  const skills = [
    { name: "Next.js", level: "Expert" },
    { name: "React", level: "Expert" },
    { name: "Tailwind CSS", level: "Expert" },
    { name: "TypeScript", level: "Advanced" },
    { name: "Node.js", level: "Advanced" },
    { name: "AI/ML", level: "Intermediate" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">About Me</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate AI & Web Developer with expertise in modern web technologies. 
            I specialize in creating responsive, user-friendly applications using Next.js and Tailwind CSS. 
            My goal is to bridge the gap between artificial intelligence and web development to create 
            innovative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <h3 className="text-xl font-semibold text-white mb-2">{skill.name}</h3>
              <p className="text-blue-100">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
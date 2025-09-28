import Link from "next/link";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500">
      <nav className="flex justify-center space-x-8 pt-8">
        <Link href="/" className="text-white font-semibold hover:text-blue-200 transition-colors">
          Home
        </Link>
        <Link href="/about" className="text-white font-semibold hover:text-blue-200 transition-colors">
          About
        </Link>
        <Link href="/projects" className="text-white font-semibold hover:text-blue-200 transition-colors">
          My Projects
        </Link>
      </nav>
      <div className="flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            My name is Safeer Rajput Sb. I am passionate about technology and learning new skills. I enjoy exploring web development, especially with modern frameworks like Next.js and Tailwind CSS. My goal is to improve my coding skills and build creative, user-friendly projects
          </h1>
          <Link
            href="/projects"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            View My Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import HeroSection from "@/components/organisms/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Hero Section (Client Component) */}
      <HeroSection />

      {/* About Me Section */}
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white text-center mb-12">
          About Me
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Profile Card */}
          <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
            <CardContent className="p-6 md:p-8 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900">
              <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-indigo-600 to-blue-500 dark:from-indigo-700 dark:to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-3xl font-bold">[Initials]</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white text-center mb-2">
                [Your Name]
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                [your role, e.g., Full-Stack Developer]
              </p>
            </CardContent>
          </Card>

          {/* About Details */}
          <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardContent className="p-6 md:p-8 text-gray-700 dark:text-gray-300 space-y-4">
              <p className="text-lg">
                I’m a passionate [your role] with over [X years] of experience in [technologies, e.g., React, Node.js, and Python]. My expertise lies in building scalable web applications and solving complex problems with elegant code.
              </p>
              <p className="text-lg">
                Beyond coding, I enjoy [hobbies, e.g., hiking, gaming], which fuel my creativity and drive to innovate. Let’s collaborate to turn ideas into reality!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
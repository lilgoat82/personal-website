import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
          About Me
        </h1>
        <Card className="max-w-2xl mx-auto shadow-lg">
          <CardContent className="p-6 text-gray-700 dark:text-gray-300 space-y-4">
            <p>
              I’m [Your Name], a [your role] with a passion for [your passion, e.g., coding, design].
            </p>
            <p>
              With [X years] of experience in [technologies], I’ve worked on [projects or achievements].
            </p>
            <p>
              Outside of work, I enjoy [hobbies], which inspire my creative approach to problem-solving.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
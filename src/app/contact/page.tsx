import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
          Contact Me
        </h1>
        <Card className="max-w-md mx-auto shadow-lg">
          <CardContent className="p-6 text-gray-700 dark:text-gray-300 space-y-4">
            <Input placeholder="Your Name" className="w-full" />
            <Input placeholder="Your Email" className="w-full" />
            <Textarea placeholder="Your Message" className="w-full" />
            <Button className="bg-indigo-600 text-white hover:bg-indigo-700 w-full">
              Send Message
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
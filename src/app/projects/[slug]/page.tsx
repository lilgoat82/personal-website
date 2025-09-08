import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { Project } from "@/types/project";
import projectsData from "@/features/projects/data.json";
import { notFound } from "next/navigation";

// Conditionally import framer-motion to handle Turbopack issues
let motion: any = null;
try {
  motion = require("framer-motion").motion;
} catch (e) {
  console.warn("Framer Motion not loaded:", e);
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project: Project | undefined = projectsData.find(
    (p) => p.slug === params.slug
  );

  if (!project) {
    notFound();
  }

  const MotionDiv = motion?.div || 'div'; // Fallback to plain div if motion is unavailable

  return (
    <MotionDiv
      {...(motion ? { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } } : {})}
      className="flex justify-center"
    >
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p>{project.description}</p>
          <div>
            <strong>Tech Stack:</strong> {project.techStack.join(", ")}
          </div>
          <Separator />
          <div className="flex flex-wrap gap-4">
            {project.links.demo && (
              <Button asChild>
                <Link href={project.links.demo} target="_blank">
                  Demo
                </Link>
              </Button>
            )}
            {project.links.repo && (
              <Button asChild variant="outline">
                <Link href={project.links.repo} target="_blank">
                  GitHub
                </Link>
              </Button>
            )}
            {project.links.live && (
              <Button asChild variant="outline">
                <Link href={project.links.live} target="_blank">
                  Live Site
                </Link>
              </Button>
            )}
            {project.links.dashboard && (
              <Button asChild variant="outline">
                <Link href={project.links.dashboard} target="_blank">
                  Dashboard
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </MotionDiv>
  );
}
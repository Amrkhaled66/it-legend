import CourseDetails from "@/src/courseDetails";

export const dynamic = "force-static";

interface PageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  const courseIds = ["1", "2", "3", "4", "5"];
  return courseIds.map((id) => ({
    id,
  }));
}

export default function Page({ params }: PageProps) {
  return <CourseDetails />;
}

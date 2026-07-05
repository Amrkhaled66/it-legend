import Link from "next/link"

const page = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <Link href="/courses">View Courses</Link>
    </div>
  )
}

export default page
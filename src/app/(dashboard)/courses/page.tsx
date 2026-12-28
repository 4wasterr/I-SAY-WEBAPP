import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Basic English Courses</h1>
        <p className="text-sm text-muted-foreground">
          Assign instructors and enroll students (ages 9–13) for classroom session tracking.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Course Rosters</CardTitle>
          <CardDescription>
            Backed by <code>/api/courses</code> (no quizzes — focused on rostering and participation).
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

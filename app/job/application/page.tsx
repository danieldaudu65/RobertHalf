import { Suspense } from "react";
import JobApplication from "./JobApplication";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <JobApplication />
    </Suspense>
  );
}



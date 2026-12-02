import { queryOptions } from "@tanstack/react-query";
import { getPublicJobs } from "@/lib/responses.functions";

export const publicJobsQuery = queryOptions({ queryKey: ["public-jobs"], queryFn: () => getPublicJobs(), staleTime: 60_000 });

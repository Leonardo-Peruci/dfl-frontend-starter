import { queryKeys } from "@/lib/queryKeys";
import { getTasks } from "@/services/task.service";
import { useQuery } from "@tanstack/react-query";

export function useGetTasks() {
  return useQuery({
    queryKey: queryKeys.tasks.all,
    queryFn: getTasks,
  });
}
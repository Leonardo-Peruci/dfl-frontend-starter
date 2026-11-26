import { queryKeys } from "@/lib/queryKeys";
import { createTask } from "@/services/task.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateTask() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.tasks.all });
        }
    });
}
import { queryKeys } from "@/lib/queryKeys";
import { deleteTask } from "@/services/task.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteTask() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteTask(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.tasks.all });
        }
    })
}
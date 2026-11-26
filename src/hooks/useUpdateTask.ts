import { queryKeys } from "@/lib/queryKeys";
import { updateTask } from "@/services/task.service";
import { UpdateTaskDto } from "@/types/task.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateTask() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dto }: { id: string; dto: UpdateTaskDto }) => updateTask(id, dto),
        onSuccess: (_data, { id }) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.tasks.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.tasks.detail(id) });
        }
    })
}
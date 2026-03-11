import apiClient from './apiClient';

export interface Task {
  id?: number;
  title: string;
  description?: string;
  priority: number;
  dueDate: string;
  status: string;
}

const TaskService = {
  getAllTasks: async (status?: string, priority?: number) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (priority) params.append('priority', priority.toString());

    const response = await apiClient.get<Task[]>(
      '/api/tasks?' + params.toString(),
    );
    return response.data;
  },

  createTask: async (task: Task) => {
    const response = await apiClient.post<Task>('/api/tasks', task);
    return response.data;
  },

  updateTask: async (id: number, task: Task) => {
    const response = await apiClient.put<Task>(`/api/tasks/${id}`, task);
    return response.data;
  },

  deleteTask: async (id: number) => {
    const response = await apiClient.delete(`/api/tasks/${id}`);
    return response.data;
  },
};

export default TaskService;

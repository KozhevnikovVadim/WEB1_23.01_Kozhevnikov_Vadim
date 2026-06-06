import TodoRepository from "../repository/todo.js";

class TodoService {
    static async getAll() {
        const response = await TodoRepository.getAll();
        return response.data || [];
    }

    static async create(description) {
        const response = await TodoRepository.create(description);
        return response.data;
    }

    static async update(id, completed) {
        const response = await TodoRepository.update(id, completed);
        return response.data;
    }

    static async delete(id) {
        const response = await TodoRepository.delete(id);
        return response;
    }
}

export default TodoService;

const TaskForm = ({ formData, setFormData, onSubmit, editing }) => {

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <form onSubmit={onSubmit} className="space-y-4">

            <div>
                <label className="block text-sm font-medium mb-1">
                    Task Title
                </label>

                <input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-md p-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Description
                </label>

                <textarea
                    name="description"
                    placeholder="Enter description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border rounded-md p-2"
                    rows="3"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Priority
                </label>

                <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full border rounded-md p-2"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Status
                </label>

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border rounded-md p-2"
                >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
            >
                {editing ? "Update Task" : "Add Task"}
            </button>

        </form>
    )
}

export default TaskForm

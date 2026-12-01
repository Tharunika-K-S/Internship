
const TaskList = ({ tasks, onEdit, onDelete }) => {

    return (
        <div className="space-y-4">

            {tasks.length === 0 && (
                <p className="text-center text-gray-500">
                    No tasks found.
                </p>
            )}

            {tasks.map((task) => (

                <div
                    key={task._id}
                    className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start gap-4"
                >

                    <div className="space-y-2">

                        <h3 className="text-lg font-semibold">
                            {task.title}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {task.description}
                        </p>

                        <div className="flex gap-2 text-sm">

                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                {task.priority}
                            </span>

                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                                {task.status}
                            </span>

                        </div>

                    </div>

                    <div className="flex gap-2">

                        <button
                            onClick={() => onEdit(task)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => onDelete(task._id)}
                            className="bg-red-500 text-white px-4 py-2 rounded"
                        >
                            Delete
                        </button>

                    </div>

                </div>

            ))}

        </div>
    )
}

export default TaskList

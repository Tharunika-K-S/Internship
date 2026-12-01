
import TaskForm from "@/components/TaskForm"
import TaskList from "@/components/TaskList"
import API from "@/services/app"
import { useEffect, useState } from "react"

const Task = () => {

    const [tasks, setTasks] = useState([])

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
    })

    const [editing, setEditing] = useState(false)
    const [editId, setEditId] = useState(null)

    // Fetch all tasks
    const fetchTasks = async () => {
    try {
        const response = await API.get('/tasks/getTasks')

        console.log("Full Response:", response)
        console.log("Task Data:", response.data.data)

        setTasks(response.data.data)

    } catch (error) {
        console.log("Fetch Error:", error)
    }
}

useEffect(() => {
    fetchTasks()
}, [])
    // Create and Update task
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            if (editing) {
                await API.put(`/tasks/update/${editId}`, formData)
                alert("Task updated successfully")
            } else {
                await API.post('/tasks/create', formData)
                alert("Task created successfully")
            }

            await fetchTasks()
            resetForm()

        } catch (error) {
            console.log("Error saving Task", error)
        }
    }

    // Reset form
    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            status: 'pending',
            priority: 'medium',
        })

        setEditId(null)
        setEditing(false)
    }

    // Edit task
    const handleEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority
        })

        setEditId(task._id)
        setEditing(true)
    }

    // Delete task
    const handleDelete = async (id) => {
        try {
            await API.delete(`/tasks/deleteTask/${id}`)
            alert("Task deleted successfully")
            await fetchTasks()
        } catch (error) {
            console.log("Error deleting Task", error)
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800">
                    Task Management
                </h1>

                <p className="text-gray-500 mt-2 mb-6">
                    Manage daily tasks
                </p>

                {/* Create Task */}
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6">

                    <h2 className="text-xl font-semibold mb-4">
                        {editing ? "Edit Task" : "Create Task"}
                    </h2>

                    <TaskForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={handleSubmit}
                        editing={editing}
                    />

                    {editing && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="mt-3 bg-gray-500 text-white px-4 py-2 rounded"
                        >
                            Cancel Editing
                        </button>
                    )}

                </div>

                {/* Task List */}
                <div className="bg-white p-6 rounded-lg shadow-sm">

                    <h2 className="text-xl font-semibold mb-4">
                        All Tasks: {tasks.length}
                    </h2>

                    <TaskList
                        tasks={tasks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                </div>

            </div>

        </div>
    )
}

export default Task

import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { editTask, toggleTaskStatus } from '../features/tasks/tasksSlice'

function Task({ task }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [newDescription, setNewDescription] = useState(task.description)

  const handleSave = () => {
    const trimmedDescription = newDescription.trim()
    if (!trimmedDescription) {
      return
    }

    dispatch(editTask({ id: task.id, description: trimmedDescription }))
    setIsEditing(false)
  }

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTaskStatus(task.id))}
      />

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={newDescription}
          onChange={(event) => setNewDescription(event.target.value)}
        />
      ) : (
        <span className={task.isDone ? 'done' : ''}>{task.description}</span>
      )}

      {isEditing ? (
        <button type="button" onClick={handleSave}>
          Save
        </button>
      ) : (
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      )}
    </li>
  )
}

export default Task

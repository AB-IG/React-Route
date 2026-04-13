import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../features/tasks/tasksSlice'

function AddTask() {
  const dispatch = useDispatch()
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedDescription = description.trim()

    if (!trimmedDescription) {
      return
    }

    dispatch(
      addTask({
        id: Date.now(),
        description: trimmedDescription,
        isDone: false,
      }),
    )

    setDescription('')
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Write a task..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default AddTask

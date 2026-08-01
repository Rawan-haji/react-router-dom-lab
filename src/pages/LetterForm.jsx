import { useState } from 'react'
import { useNavigate } from 'react-router'

const LetterForm = (props) => {
  const navigate = useNavigate()

  const initialState = {
    mailboxId:'',
    recipient: '',
    message: '',
  }

  const [formData, setFormData] = useState(initialState)

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    props.addLetter({
      ...formData,
      mailboxId: Number(formData.mailboxId),
    })
    setFormData(initialState)
    navigate(`/mailboxes/${formData.mailboxId}`)
  }

  return (
    <main>
      <h1>New Letter</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="mailboxId">Select a Mailbox:</label>
        <select
          id="mailboxId"
          name="mailboxId"
          value={formData.mailboxId}
          onChange={handleChange}
        >
          {props.mailboxes.map((mailbox) => (
            <option key={mailbox._id} value={mailbox._id}>
              Mailbox {mailbox._id}
            </option>
          ))}
        </select>

        <label htmlFor="recipient">Recipient Name:</label>
        <input
          type="text"
          id="recipient"
          name="recipient"
          placeholder="Recipient name"
          value={formData.recipient}
          onChange={handleChange}
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          placeholder="Write your letter here..."
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>
    </main>
  )
}

export default LetterForm
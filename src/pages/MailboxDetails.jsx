import { useParams } from 'react-router'

const MailboxDetails = (props) => {
  const { mailboxId } = useParams()

  const selectedBox = props.mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  )

  const selectedLetters = props.letters.filter(
    (letter) => letter.mailboxId === Number(mailboxId)
  )

  if (!selectedBox) {
    return <h2>Mailbox Not Found!</h2>
  }

  return (
    <main>
      <h1>Mailbox {selectedBox._id}</h1>
      <h2>Details</h2>
      <p>Boxholder: {selectedBox.boxOwner}</p>
      <p>Box Size: {selectedBox.boxSize}</p>

      <h2>Letters</h2>
      {selectedLetters.length === 0 ? (
        <p>No letters sent to this mailbox yet.</p>
      ) : (
        <ul>
          {selectedLetters.map((letter, index) => (
            <li key={index}>
              <p><strong>Dear {letter.recipient},</strong></p>
              <p>{letter.message}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default MailboxDetails
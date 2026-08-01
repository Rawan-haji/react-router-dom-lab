import { useState } from 'react'
import { Route, Routes } from 'react-router'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import MailboxList from './pages/MailboxList'
import MailboxDetails from './pages/MailboxDetails'
import MailboxForm from './pages/MailboxForm'
import LetterForm from './pages/LetterForm'

const App = () => {
  const [mailboxes, setMailboxes] = useState([])
  const [letters, setLetters] = useState([])

  const addBox = (formData) => {
    const newBox = {
      _id: mailboxes.length + 1,
      boxOwner: formData.boxOwner,
      boxSize: formData.boxSize,
    }
    setMailboxes([...mailboxes, newBox])
  }

  const addLetter = (formData) => {
    setLetters([...letters, formData])
  }

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />
        <Route 
          path="/mailboxes/:mailboxId" 
          element={<MailboxDetails mailboxes={mailboxes} letters={letters} />} 
        />
        <Route path="/new-mailbox" element={<MailboxForm addBox={addBox} />} />
        <Route 
          path="/new-letter" 
          element={<LetterForm mailboxes={mailboxes} addLetter={addLetter} />} 
        />
        <Route path="*" element={<h2>Mailbox Not Found!</h2>} />
      </Routes>
    </>
  )
}

export default App
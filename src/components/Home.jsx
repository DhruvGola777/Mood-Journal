import { useState } from "react"

const Home = ({notes,setNotes}) => {
    const [Field, setField] = useState('')
    const [selectedEmoji, setSelectedEmoji] = useState("");
    const Mood = ['😊', '😔', '🤬', '😪', '😨']

    const savenotes = () => {
        if (!selectedEmoji || !Field.trim()) {
            alert("You must write something.")
            return;
        }
        const newnotes = {
            emoji: selectedEmoji,
            Text: Field,
            date:new Date().toLocaleDateString()
        }
        setNotes([...notes, newnotes]);
        setField('');
        setSelectedEmoji('');
        alert("Your Today's mood is saved!!");
    }
    return (
        <div className="main">
            <div className='parent'>
                <h1>How's your mood today?</h1>
                <div className="emoji-container">
                    {Mood.map(mood => {
                        return <div key={mood}
                            className={`${selectedEmoji === mood ? "selectedEmoji" : ""
                                }`}
                            onClick={()=>setSelectedEmoji(mood)}>{mood}</div>
                    })}
                </div>
                <div className="textarea">
                    <textarea name="textarea" value={Field} id="text" placeholder="Write your mood..." cols={50} rows={7} onChange={(e) => {
                        setField(e.target.value)
                    }}>
                    </textarea>
                </div>
                <div className="button">
                    <button id='btn' onClick={savenotes}>
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home

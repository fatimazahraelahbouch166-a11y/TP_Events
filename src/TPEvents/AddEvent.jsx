import { useState } from "react"

function AddEvent({onsave,setShowForm}) {
    const [Title,setTitle] = useState('')
    const [date,setDate] = useState('')
    const [Type,setType] = useState('All')
    const [Location,setLocation] = useState('')
    const [Description,setDescription] = useState('')
    const MorSubmit = (e) => {
       e.preventDefault()
       onsave(Title, Description, date, Location, Type)
    }
    return (
        <div style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            maxWidth: "500px",
            margin: "20px auto",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }}>
            <form onSubmit={MorSubmit} style={{
                 position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  maxWidth: "600px",
  maxHeight: "90vh",
  overflowY: "auto",          
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  backgroundColor: "#f9f9f9",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  fontFamily: "Arial, sans-serif",
  zIndex: 1000,
             
            }}>
                <input 
                    type="text" 
                    placeholder="Titre" 
                    onChange={(e)=>setTitle(e.target.value)}
                    style={{
                        padding: "10px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px"
                    }}
                />
                <input 
                    type="date" 
                    onChange={(e)=>setDate(e.target.value)}
                    style={{
                        padding: "10px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px"
                    }}
                />
                <select 
                    onChange={(e)=>setLocation(e.target.value)}
                    style={{
                        padding: "10px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px"
                    }}
                >
                    <option value="A distance">A distance</option>
                    <option value="Tanger">Tanger</option>
                    <option value="Casablanca">Casablanca</option>
                    <option value="Agadir">Agadir</option>
                    <option value="Rabat">Rabat</option>
                </select>
                <select 
                    onChange={(e)=>setType(e.target.value)}
                    style={{
                        padding: "10px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px"
                    }}
                >
                    <option value="Atelier">Atelier</option>
                    <option value="Conference">Conference</option>
                    <option value="Personnel">Personnel</option>
                    <option value="Autre">Autre</option>
                </select>
                <textarea 
                    placeholder="Description" 
                    onChange={(e)=>setDescription(e.target.value)}
                    style={{
                        padding: "10px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px",
                        minHeight: "80px",
                        resize: "vertical"
                    }}
                ></textarea>
                <input 
                    type="submit" 
                    value="Enregistrer" 
                    style={{
                        padding: "12px",
                        borderRadius: "8px",
                        border: "none",
                        backgroundColor: "#1890ff",
                        color: "#fff",
                        fontWeight: "bold",
                        cursor: "pointer",
                        transition: "background-color 0.2s"
                    }}
                />
                <button 
                    style={{
                        padding: "12px",
                        borderRadius: "8px",
                        border: "none",
                        backgroundColor: "#1890ff",
                        color: "#fff",
                        fontWeight: "bold",
                        cursor: "pointer",
                        transition: "background-color 0.2s"
                    }}
                onClick={()=> setShowForm(false)}>Annuler</button>
            </form>
        </div>
    )
}

export default AddEvent

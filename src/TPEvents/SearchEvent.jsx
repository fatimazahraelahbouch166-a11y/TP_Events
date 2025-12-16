function SearchEvent({Trie,setTrie,setShowForm,setType}){
  return (
    <div style={{
      display: "flex",
      gap: "15px",
      justifyContent: "center",
      alignItems: "center",
      margin: "20px 0",
      flexWrap: "wrap",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
       <select 
         onChange={(e)=>setType(e.target.value)}
         style={{
           padding: "10px",
           borderRadius: "8px",
           border: "1px solid #ccc",
           fontSize: "14px",
           cursor: "pointer"
         }}
       >
         <option value="All">Tous</option>
         <option value="Atelier">Atelier</option>
         <option value="Conference">Conference</option>
         <option value="Personnel">Personnel</option>
         <option value="Autre">Autre</option>
       </select>

       <button 
         onClick={()=>{
           if(Trie === "croissant"){
             setTrie("decroissant")
           } else {
             setTrie("croissant")
           }
         }}
         style={{
           padding: "10px 15px",
           borderRadius: "8px",
           border: "none",
           backgroundColor: "#7dbaf3ff",
           color: "#fff",
           fontWeight: "bold",
           cursor: "pointer",
           transition: "background-color 0.2s"
         }}
       >
         Trier par Date
       </button>

       <button 
         onClick={()=>setShowForm(true)}
         style={{
           padding: "10px 15px",
           borderRadius: "8px",
           border: "none",
           backgroundColor: "#52c41a",
           color: "#fff",
           fontWeight: "bold",
           cursor: "pointer",
           transition: "background-color 0.2s"
         }}
       >
         Ajouter un evenement
       </button>
    </div>
  )
}

export default SearchEvent

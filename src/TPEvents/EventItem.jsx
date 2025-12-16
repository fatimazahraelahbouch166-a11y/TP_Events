function EventItem({props,ondelete,onUpdate,Isfavori,setIsFavoris,setFavoriList,favoriList}){
  return (
    <div style={{
        backgroundColor: "#fff",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        marginBottom: "15px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    }}>
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px"
        }}>
            <b style={{fontSize:"18px", color:"#333"}}>{props.title}</b>
            <div style={{display:"flex", gap:"10px"}}>
                <button 
                    onClick={()=>ondelete()} 
                    style={{
                        border:"none",
                        background:"transparent",
                        cursor:"pointer",
                        fontSize:"16px"
                    }}
                >❌</button>
                <button 
                    onClick={()=>onUpdate()} 
                    style={{
                        border:"none",
                        background:"transparent",
                        cursor:"pointer",
                        fontSize:"16px"
                    }}
                >✏️</button>
                <button 
                    onClick={()=>{
                      if (Isfavori===true){
                        setIsFavoris(false)
                      }
                       if (Isfavori===false){
                        setIsFavoris(true)
                      }
                        if(!favoriList.includes(props)){
                            setFavoriList([...favoriList, props])
                        }
                    }}
                    style={{
                        border:"none",
                        background:"transparent",
                        cursor:"pointer",
                        fontSize:"16px",
                        color: Isfavori ? "#fadb14" : "#ccc"
                    }}
                >⭐</button>
            </div>
        </div>
        <span style={{color:"#666", fontSize:"14px"}}>{props.date}. {props.location}</span>
        <p style={{color:"#444", marginTop:"8px"}}>{props.description}</p>
    </div>
  )
}

export default EventItem

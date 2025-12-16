function Header({listEvents,listFav}){
    return (
        <div style={{
            backgroundColor: "#f3b8e1ff",
            color: "#fff",
            padding: "20px",
            borderRadius: "0 0 12px 12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            marginBottom: "20px"
        }}>
             <h1 style={{margin: "0", fontSize: "28px"}}>Event Planner</h1>
             <div style={{marginTop:"8px", fontSize:"16px"}}>
                {listEvents.length} {listEvents.length<=1 ? "Evenement" : "Evenements"}_{listFav.length} favoris ⭐
             </div>
        </div>
    )
}

export default Header

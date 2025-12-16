import { useState } from "react"
import EventItem from "./EventItem"
import Header from "./header"
import SearchEvent from "./SearchEvent"
import AddEvent from "./AddEvent"
function ListEvents(){
    const evenements=[{id:1,title:"Photographie",description:"",date:"19/12/2025",location:"Tanger",type:"Atelier"},{id:2,title:"Machine Learning",description:"Learning Machine",date:"27/12/2025",location:"a distance",type:"Conference"}]
    const [Events,setEvents]=useState(evenements)
    const [isFav,SetIsfav]=useState(false)
    const [favoris,setFavoris]=useState([])
    const [trie,setTrie]=useState("croissant")
     const [Type,setType]=useState("All")
    const [showForm,setShowForm]=useState(false)
    const filtered=Events.filter(event=>{
       return Type==="All"?true:event.type===Type
    })
   if (trie === "croissant") {
  filtered.sort((a, b) => a.date.localeCompare(b.date))
} else {
  filtered.sort((a, b) => b.date.localeCompare(a.date))
}
    const supprimer=(index)=>{
      const newList=[...Events]
      newList.splice(index,1)
      setEvents(newList)
    }
    const modifier=(event)=>{
        
    }
    const AjouterEvent=(Title,Description,date,Location,Type)=>{
      const NewEvent={
        id:Events.length+1,
        title:Title,
        description:Description,
        date:date,
        location:Location,
        type:Type
      }
      setEvents([...Events,NewEvent])
    }
    console.log(favoris)
    return (
        <div>
            <Header listEvents={Events} listFav={favoris} />
            <SearchEvent Trie={trie} setTrie={setTrie} setShowForm={setShowForm} setType={setType}/>
            {showForm && <AddEvent onsave={AjouterEvent} setShowForm={setShowForm}/>}
        <div>
            {filtered.map((event,index)=>(
                <EventItem  props={event} key={index} ondelete={()=>supprimer(index)} onUpdate={ ()=>modifier(event)} Isfavori={isFav} setIsFavoris={SetIsfav} favoriList={favoris} setFavoriList={setFavoris}/>
            ))}
        </div>
        </div>
    )
}
export default ListEvents
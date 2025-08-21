import React, {useState, useMemo} from 'react'

const Memo1 = () => {
    const [search, setSearch] = useState("");
    const names = ['Alice','Bob','Charlie','David','Eve'];
    const filteredNames = useMemo(()=>{
        console.log('Filtering names');
        return names.filter(name =>name.toLowerCase().includes(search.toLowerCase()))
    },[search]);
  return (
    <div>
        <h2>Search Names</h2>
      <input type="text" placeholder='Type of Search' value={search}  onChange={(e)=> setSearch(e.target.value)}/>

    <ul>
        {filteredNames.map(name => <li key={name}>{name}</li>)}
      </ul>
       </div>
  )
}

export default Memo1;
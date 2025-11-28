import React, {useState} from "react";


const Header = () =>{
    const [name, setName] = useState("deepika");

    return (
        <div>
            <h1>Hello {name}</h1>
            <button onClick={() => setName("simran")} >Change name</button>
        </div>
    )
}

export default Header;
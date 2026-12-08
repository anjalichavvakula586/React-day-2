import React from "react";
function Banners(props){
    return(
        <div>
            <h2>{props.title}</h2>
            <p>{props.description}</p>
            <button>{props.button}</button>
        </div>
    );
}
export default Banners;
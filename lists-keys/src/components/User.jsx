import React from "react";
function User(props){
    return(
        <div>
            <h1>{props.name}</h1>
            <p>{props.role}</p>
            <img src={props.imgurl}/>
        </div>
    );
}
export default User;
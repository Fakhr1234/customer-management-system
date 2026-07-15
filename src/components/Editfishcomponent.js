import React from "react";
import propTypes from "prop-types";
export default function Editfishcomponent({fish,index,newupdatedfish,removefish}) {
    const handlefishupdated=(e)=>{
        // const updatedfish={...fish};
        // updatedfish[e.target.name]=e.target.value;
        // console.log(updatedfish);
        const updatedfish={...fish};
        updatedfish[e.currentTarget.name]=e.currentTarget.value;    // console.log(updatedfish[e.currentTarget.name] ,e.currentTarget.name );   
        newupdatedfish(index,updatedfish);
    }
    const buttonhandler=()=>{
        removefish(index);
    }
    return (
        <div className="fish-edit">
            <input name="name" type="text" placeholder="Name" onChange={handlefishupdated} value={fish.name}></input>
            <input name="price" type="number" onChange={handlefishupdated}  placeholder="Price" value={fish.price}></input>
            <select name="status" onChange={handlefishupdated} value={fish.status}>
                <option value="available">Fresh!</option>
                <option value="unavailable">Sold Out!</option>
            </select>
            <textarea name="desc" type="text" placeholder="Description"  onChange={handlefishupdated} value={fish.desc}></textarea>
            <input name="image" type="text" placeholder="Image" onChange={handlefishupdated} value={fish.image}></input>
            <button onClick={buttonhandler}>
                dlete Fish  
            </button>        
        </div>
    )
}
Editfishcomponent.propTypes={
    fish:propTypes.shape({
        name:propTypes.string.isRequired,
        price:propTypes.number.isRequired,
        image:propTypes.string.isRequired,
        desc:propTypes.string.isRequired,
        status:propTypes.string.isRequired
    }),
    index:propTypes.string.isRequired,
    newupdatedfish:propTypes.func.isRequired,
    removefish:propTypes.func.isRequired
}
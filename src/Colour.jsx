import React from 'react';
const Colours=({data})=>{
    return(
        <>
        {

        
        data && data.map((d)=>{
            return(
                <div className="card" key={d.id} style={{background:d.colour}}>
                <div className="container" >
                    <h4><b>{d.name}</b></h4>
                    <p>{d.colour}</p>
                    
                </div>

                </div>
            )
        })
    }
        <h1>This is Colours component</h1>
        
        </>
    )
}
export default Colours
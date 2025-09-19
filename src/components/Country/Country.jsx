import React, { useState } from 'react';
import './Country.css'
const Country = ({country}) => {

    const [Visited, setVisited] = useState(false);
    const handleVisited = () =>{
       setVisited(Visited? false : true);
    }
    return (
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.official}</h3>
            <p>Capital: {country.capital.capital}</p>
            <p>Population: {country.population.population} {country.area.area > 300000 ? "Big country" : "Small country"}</p>
             <button onClick={handleVisited}>
                {Visited ? "Visited" : "Not Visited"}
             </button>
        </div>
    );
};

export default Country;
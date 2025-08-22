import React from 'react'

const PetList = ({ pets, handleSelect, isFormOpen, handleFormView }) => {
  return (
    <div className='sidebar-container'>
        <h1>Pet List</h1>
        <div className='list-container'>
            {!pets.length ? (
                <h2>No Pets Yet!</h2>
            ): (
            <ul>
                {pets.map(pet => (
                    <li 
                    key={pet._id} 
                    style={{cursor: "pointer", color: "#646CFF"}}
                    onClick={() => handleSelect(pet)}
                    >
                        {pet.name}
                    </li>
                ))}
            </ul>
            )}
        </div>
        <button onClick={handleFormView}>
            {isFormOpen? "Close Form" : "New Pet"}
        </button>
    </div>
  )
}

export default PetList
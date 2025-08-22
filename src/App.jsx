import React from 'react'
import { useState, useEffect } from 'react'
import "./App.css"
// as petService take the object thats exports from that petService

/*
almost we are doing this
const petService = {
  index,
}
*/
import * as petServices from "./services/petServices.js"
import PetList from './components/PetList/PetList.jsx'
import PetDetail from './components/PetDetail/PetDetail.jsx'
import PetForm from './components/PetForm/PetForm.jsx'

const App = () => {
  const [pets, setPets] = useState([])
  const [selected, setSelected] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  
  useEffect(() => {

    const fetchPets = async () => {
      try {
        const fetchedPets = await petServices.index()

        if(fetchedPets.err){
          throw new Error(fetchPets.err)
        }
        setPets(fetchedPets)

      } catch (err) {
        console.log(err)
         // throw an error using JS built 
        // in Error Class passing the error the res
      }
     
    }
    fetchPets()

  }, []) // We want a empty dependency array so that this useEffect only 
  // run on component mount (only once when the component is loaded )

  const handleSelect = (pet) => {
    setSelected(pet)
  }

  const handleFormView = (pet) => {
    if (!pet._id) setSelected(null)
    setIsFormOpen(!isFormOpen)
  }

  const handleAddPet = async (formData) => {
    try {
      const newPet = await petServices.create(formData)
      console.log(newPet)

      setPets([...pets, newPet])
      setIsFormOpen(false)
    } catch (err) {
      console.log(err)
    }
  }

  const handleUpdatePet = async (formData, petId) => {
    try {
      const updatedPet = await petServices.update(formData, petId)
      console.log(updatedPet)

      if (updatedPet.err) {
        throw new Error(updatedPet.err);
      }
      const updatedPetList = pets.map((pet) => (
      // If the _id of the current pet is not the same as the updated pet's _id,
      // return the existing pet.
      // If the _id's match, instead return the updated pet.
      pet._id !== updatedPet._id ? pet : updatedPet
      ))
      // Set pets state to this updated array
      setPets(updatedPetList)
      // If we don't set selected to the updated pet object, the details page will
      // reference outdated data until the page reloads.
      setSelected(updatedPet)
      setIsFormOpen(false)
    } catch (err) {
      console.log(err)
    }
  }

  const handleDeletePet = async (petId) => {
    try {
      const deletedPet = await petServices.deletePet(petId)
      console.log(deletedPet)
  
      if (deletedPet.err) {
        throw new Error(deletedPet.err)
      }

      const deletedPetId = pets.filter((pet) => pet._id !== deletedPet._id)
      setPets(deletedPetId)
      setIsFormOpen(false)
      setSelected(null)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      < PetList 
      pets={pets} 
      handleSelect={handleSelect} 
      handleFormView={handleFormView} 
      isFormOpen={isFormOpen}
      />
      {isFormOpen ? 
      < PetForm selected={selected}
       handleAddPet={handleAddPet}
        handleUpdatePet={handleUpdatePet}
         /> : 
         < PetDetail selected={selected} 
         handleFormView={handleFormView} 
         handleDeletePet={handleDeletePet}
         /> }
    </div>
  )
}

export default App

// for VITE env variable we import from import.meta.env.VITE_<Your Variable Name>
const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/pets`

const index = async () => {
    try {
        // fetch does GET request by Default
        // so this is a get to http://localhost:3000/pets
        const res = await fetch(BASE_URL)
        return res.json()

    } catch (err) {
        console.log(err)
    }
}

const create = async (formData) => {
    try {
        const res = await fetch(BASE_URL, {
            // make this a POST
            method: "POST",
            // we want to send JSON
            headers: {
                "Content-Type": "application/json"
            },
            // The formData, converted to JSON, is sent as the body
            // This will be received on the back-end as req.body
            body: JSON.stringify(formData)
        })
        return res.json()
        
    } catch (err) {
        console.log(err)
    }
}

const update = async (formData, petId) => {
    try {
        const res = await fetch(`${BASE_URL}/${petId}`, {
            method: "PUT",

            // we want to send JSON
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(formData)
        })
        return res.json()
    } catch (err) {
        console.log(err)
    }
}

const deletePet = async (petId) => {
    try {
        const res = await fetch(`${BASE_URL}/${petId}`, {
            method: "DELETE",
        })
        return res.json()
    } catch (err) {
        console.log(err)
    }
}

export {
    index,
    create,
    update,
    deletePet
}


import {  useEffect, useState } from 'react'
import { Card } from '../card'
import './style.css'
import axios from 'axios'

export const Main = () => {
    const [personagens, setPersonagens] = useState([])

    // useEffect(() => {
    //     fetch ('https://dragonball-api.com/api/characters')
    //     .then(res => res.json())
    //     .then(data => {
    //         console.log(data.items[0])
    //         setPersonagens(data.items)
    //     })
    //     .catch(err => console.log(err))
    // }, [])

    useEffect(() => {
        axios.get('https://dragonball-api.com/api/characters?limit=58')
        .then(res => {
            setPersonagens(res.data.items)
        })
        .catch(err => console.log(err))
    }, [])

    return(
        <main>
            {personagens.map((personagens) => (
                <Card 
                    images={personagens.image} 
                    title={personagens.name} 
                    description={personagens.description} 
                />
               
            ))}
        </main>
    )
}

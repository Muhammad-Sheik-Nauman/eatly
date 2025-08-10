import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Corousel from '../components/Corousel'
import Card from '../components/Card'


export default function Home() {
    return (
        <div>
            <div><Navbar /></div>
            <div><Corousel /></div>
            <div className='m-3'>
                <Card />
                <Card />
                <Card />
                <Card />
                </div>
            <div><Footer /></div>
            
        </div>
    )
}

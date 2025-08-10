import React from 'react'

export default function Card() {
    return (
        <div>
            <div className="card m-3" style={{ width: '18rem', fontFamily: 'Arial, sans-serif', overflow: 'visible' }}>
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Momo_nepal.jpg/1200px-Momo_nepal.jpg" alt='pic'/>
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <div className="container w-100" style={{ overflow: 'visible' }}>
                        <select className='m-2 h-100 bg-success rounded' style={{ position: 'relative' }}>
                            {
                                Array.from(Array(3), (e, i) => {
                                    return <option key={i}>{i + 1}</option>
                                }
                                )
                            }
                        </select>
                        <select className='m-2 h-100  bg-success rounded'>
                            <option>Half</option>
                            <option>full</option>

                        </select>
                        <div className='d-inline h-100 fs-8 '>Total Price</div>
                    </div>
                    
                    
                </div>
                
            </div>

        </div>
        
    )
}

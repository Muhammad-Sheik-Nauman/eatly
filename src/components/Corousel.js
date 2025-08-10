import React from 'react'
export default function () {
    return (
        <div >
            <div id="carouselControls" className="carousel slide" data-bs-ride="carousel" style={{
                position: 'relative', display: 'flex', height: '20em',
                backgroundAttachment: 'fixed',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="https://content.jdmagicbox.com/comp/def_content_category/burger-bros/blog-1-burger-bros-1-x3wq9.jpg" className="d-block w-100" alt="..." />
                    </div>

                </div>


                <div className="container-fluid d-flex justify-content-center" style={{ position: 'absolute', bottom: 10, left: 0, right: 0, zIndex: 10 }}>
                    <form className="d-flex w-50" role="search">
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                        <button className="btn btn-success text-white" type="submit">Search</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

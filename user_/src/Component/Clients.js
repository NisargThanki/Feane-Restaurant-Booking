import React from 'react'

function Clients() {
  return (
    <>
     <section className="client_section layout_padding-bottom bg-warning">
      <div className="container">
        <div className="heading_container heading_center psudo_white_primary mb_45">
          <h2>What Says Our Customers</h2>
        </div>
        <div id="customerCarousel" className="carousel slide" data-bs-ride="carousel">
          <ol className="carousel-indicators">
            <li data-bs-target="#customerCarousel" data-bs-slide-to="0" className="active"></li>
            <li data-bs-target="#customerCarousel" data-bs-slide-to="1"></li>
          </ol>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="d-flex align-items-center justify-content-center">
                <div className="box text-center">
                  <div className="detail-box">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
                    </p>
                    <h6>Moana Michell</h6>
                    <p>magna aliqua</p>
                  </div>
                  <div className="img-box">
                    <img src="images/client1.jpg" alt="Client Image 1" className="d-block w-100"/>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="d-flex align-items-center justify-content-center">
                <div className="box text-center">
                  <div className="detail-box">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
                    </p>
                    <h6>Mike Hamell</h6>
                    <p>magna aliqua</p>
                  </div>
                  <div className="img-box">
                    <img src="images/client2.jpg" alt="Client Image 2" className="d-block w-100"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <a className="carousel-control-prev" href="#customerCarousel" role="button" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </a>
          <a className="carousel-control-next" href="#customerCarousel" role="button" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </a>
        </div>
      </div>
    </section>

    </>
  )
}

export default Clients
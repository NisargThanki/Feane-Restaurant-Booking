import React from 'react'

function Book_() {
    return (
        <>
            <section className="book_section layout_padding" style={{backgroundColor:'#222831'}}>
                <div className="container  text-center ">
                    <div className="heading_container ">
                        <h2 style={{color:'white'}}>
                            Book A Table
                        </h2>
                    </div>
                    <div className="row">
                        <div className="col-md-6 ">
                            <div className="form_container">
                                <form action="">
                                    <div>
                                        <input type="text" className="form-control" placeholder="Your Name" />
                                    </div>
                                    <div>
                                        <input type="text" className="form-control" placeholder="Phone Number" />
                                    </div>
                                    <div>
                                        <input type="email" className="form-control" placeholder="Your Email" />
                                    </div>
                                    <div>
                                        <select className="form-control nice-select wide">
                                            <option value="" disabled selected>
                                                How many persons?
                                            </option>
                                            <option value="">
                                                2
                                            </option>
                                            <option value="">
                                                3
                                            </option>
                                            <option value="">
                                                4
                                            </option>
                                            <option value="">
                                                5
                                            </option>
                                        </select>
                                    </div>
                                    <div>
                                        <input type="date" className="form-control" />
                                    </div>
                                    <div className="btn_box">
                                        <button>
                                            Book Now
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div >
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.7628926928824!2d70.44594797597944!3d21.556124669455553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395803207b4c8fe7%3A0x72418dddfe9ab327!2sHotel%20gamthi!5e0!3m2!1sen!2sin!4v1722061375219!5m2!1sen!2sin"
                                    width="600"
                                    height="450"
                                    style={{ border: '0' }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe> </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Book_
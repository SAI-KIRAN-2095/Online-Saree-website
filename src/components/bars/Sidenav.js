import React from 'react'
import amar from '../Asserts/amar.jpeg'
function Sidenav() {
  return (
     <div>
         <div className=''>
              <nav class="navbar bg-body-tertiary">
          <div class="container-fluid">
            <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
              <div class="offcanvas-header">
                <h5 class="offcanvas-title" id="offcanvasNavbarLabel">SHOP BY CATEGORY</h5>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
              </div>
              <div class=" sidebar offcanvas-body">
                <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
                  <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="home">Home</a>
                              <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                             Generative AI
                            </a>
                            <ul class="dropdown-menu">
                              <li><a class="dropdown-item" href="/chatbot">AI Chatbot</a></li>
                              <li>
                                <hr class="dropdown-divider"/>
                              </li>
                              <li><a class="dropdown-item" href="/Image">Image to Text gen</a></li>
                              <li>
                                <hr class="dropdown-divider"/>
                              </li>
                              <li><a class="dropdown-item" href="/logo">Logo Changer</a></li>
                              <li>
                                <hr class="dropdown-divider"/>
                              </li>
                              <li><a class="dropdown-item" href="/fassion">Fashion_Ecommerce</a></li>
                            </ul>
                          </li>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="/kanchi">Kanchivaram</a>
                  </li>
                  <li><a class="dropdown-item mb-3" href="/banara">Banaras</a></li>
                  <li><a class="dropdown-item mb-3" href="/mysore">Mysore Silk</a></li>
                  <li><a class="dropdown-item mb-3" href="/organza">Organza</a></li>
                  <li><a class="dropdown-item mb-3" href="/handloom">Handloom</a></li>
                  <li><a class="dropdown-item mb-3" href="/tussar">Tussar</a></li>
                  <li><a class="dropdown-item mb-3" href="/georgatte">Georgette</a></li>
                  <li><a class="dropdown-item mb-3" href="/chiffon">Chiffon</a></li>
                  <li><a class="dropdown-item mb-3" href="/crepe">Crepe</a></li>
                  <li><a class="dropdown-item mb-3" href="/avriti">Avriti Sarees</a></li>
                </ul>
                <form class="d-flex mt-3" role="search">
                  <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                  <button class="btn btn-outline-success" type="submit">Search</button>
                </form>
              </div>
              <div className='profile'>
              <h3>Profile</h3>
              <div>
                <button type="button" class="btn btn-outline-light"><img className='amar' src={amar} alt=""/><a href='/profile'>Amarnath reddy</a></button>
             </div>
             
             <h6 style={{color:"white"}} ><i style={{fontSize:'15px'}} className="bi bi-gear me-3"></i><a href='/main'>Setting and privacy</a></h6>
              <h4 style={{color:'black'}} ><i style={{fontSize:'20px'}} className="bi bi-box-arrow-right me-3"></i><a href='life'>Logout</a></h4>
              </div>
            </div>
          </div>
        </nav>
        </div>
        </div>
  )
}

export default Sidenav


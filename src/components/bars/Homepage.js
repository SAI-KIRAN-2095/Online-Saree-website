import React from 'react'
function Homepage() {
  return (
    <div>
      <div id="carouselExampleInterval" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner w-70 p-3 object-fit-contain border rounded ">
    <div class="carousel-item active" data-bs-interval="2000">
      <img src="https://media.slidesgo.com/storage/39069361/london-fashion-week1691577955.jpg" class="d-block w-100" alt=""/>
    </div>
    <div class="carousel-item" data-bs-interval="2000">
      <img src="https://kalamandir.com/media/magiccart/magicslider/b/a/banners03_1_.jpg" class="d-block w-200" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="https://www.slideegg.com/image/catalog/65387-fashion-templates-dresses.png" class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
    </div>
    </div>
  )
}

export default Homepage

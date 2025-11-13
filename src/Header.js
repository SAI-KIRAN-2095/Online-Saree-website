import React from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import icon from './components/Asserts/icon.png';
import Sidenav from './components/bars/Sidenav';
export default function Header() {
  return (
    <div>
      
        <div className='searchin d-flex justify-content-between  '>
      <form className="d-flex col-3 p-3 mb-2" role="search"><i class="bi bi-search btn btn-outline-secondary"></i>
        <input className="form-control me- search "  type="search" placeholder="Search For item..." aria-label="Search"/>
      </form>

      <div className='d-flex justify-content-between' >
      <i style={{fontSize:'27px'}} class="bi bi-heart me-4"></i>
      <a href='/cart'><i style={{fontSize:'27px'}} className="bi bi-cart me-4  "></i></a>
      <a href='/contact'><i  style={{fontSize:'27px'}}className="bi bi-person-check me-3 "></i></a>
       <Sidenav/>
       </div>
      </div>
      
      <div className='titlecard'>                                         
           <img src={icon} className="card-img-top" alt=""/>
      </div>
      <div className=' '>
      <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner mass">
    <div className="carousel-item ">
      <img src="https://www.koskii.com/cdn/shop/files/Saree-Desktop_91629f08-5123-4ba6-b3dd-eb488665690e.jpg?v=1755495842&width=1920" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item active">
      <img src="https://kalamandir.com/media/magiccart/magicslider/b/a/banners03_1_.jpg" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://www.koskii.com/cdn/shop/files/RM-Desktop_2.jpg?v=1755495842&width=1920" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://www.koskii.com/cdn/shop/files/DM-Desktop_dde7a703-706e-469e-8caa-ab0c7d753dda.jpg?v=1755495842&width=1920" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://www.koskii.com/cdn/shop/files/Festive-Glam-Desktop.jpg?v=1755495842&width=1920" className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
        </div>
          <h1 className='d-flex justify-content-center'><i>Best Selling Products</i></h1> 
            <div className='item'>
            <div className="card" >
                  <img src="https://static.wixstatic.com/media/faf1ba_78c7a05c62a24c61a99d18980455fc89~mv2.jpg/v1/fill/w_526,h_692,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/faf1ba_78c7a05c62a24c61a99d18980455fc89~mv2.jpg" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href=" #" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://cdn.exoticindia.com/images/products/original/textiles-01-2025/gak664.jpg" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://assets0.mirraw.com/images/12874576/image_zoom.jpeg?1727864740" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
              <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmkSysOxolbPGF_ILIaNMll7YqPut0B6wBnw&s" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">__</p>
                    <a href="/" className="btn btn-primary">Go somewhere</a>
                  </div>   
              </div>

          </div>
          <div className='item'>
            <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXf5hCDs3Z0HkL5nygyyiVHaEPGxosMHCSzVSVme59X7VzBZSMYwVErBHCsgSQV4q_b88&usqp=CAU" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href=" #" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://i.pinimg.com/236x/35/7c/66/357c66b78917f28864460d10008c645d.jpg" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgaEwUOedF150QB2vxoMQKxWowbMnmTUybMg&s" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
              <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz65dbcpAq3Igtz_8Wh1gnwLy6BOmga7xX8g&s" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">__</p>
                    <a href="/" className="btn btn-primary">Go somewhere</a>
                  </div>   
              </div>

          </div>
          <div className='item'>
            <div className="card" >
                  <img src="https://assets0.mirraw.com/images/12511425/image_zoom.jpeg?1717584069" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href=" #" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://img.tatacliq.com/images/i11/437Wx649H/MP000000017625064_437Wx649H_202305211627251.jpeg" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://assets0.mirraw.com/images/13070196/CLAPDCSRSW240056_GY_2_zoom.jpg?1738600229" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
              <div className="card" >
                  <img src="https://5.imimg.com/data5/ANDROID/Default/2022/6/OC/YW/BW/50903626/product-jpeg-500x500.jpg" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">__</p>
                    <a href="/" className="btn btn-primary">Go somewhere</a>
                  </div>   
              </div>

          </div>
          <div className='item'>
            <div className="card" >
                  <img src="https://t4.ftcdn.net/jpg/08/27/22/07/360_F_827220796_mXrTTYh7jlYoycgLZFgX4f48VzAvYtIw.jpg" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href=" #" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://goswadeshi.in/cdn/shop/files/gcamlslsaa0248__1.jpg?v=1736936875" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
               <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-SLD_kymW1tyPWlqw9vTFPOzX_CkbpAynMw&s" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Lavender Plain Taffeta Silk Saree...</h5>
                    <p className="card-text"> 11,893₹ 30%</p>
                    <a href="/" className="btn btn-primary">more</a>
                  </div>   
              </div>
              <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5sDTbohfDDPg3WqxFX2xJ-gvXzS73g40yBA&s" className="card-img-top" alt="..."/>
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">__</p>
                    <a href="/" className="btn btn-primary">Go somewhere</a>
                  </div>   
              </div>

          </div>
             
    </div>
  )
}

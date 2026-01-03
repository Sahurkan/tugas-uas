import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>Berita Online</h5>
            <p>Portal berita terpercaya untuk informasi terkini.</p>
          </div>
          <div className="col-md-4">
            <h5>Navigasi</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light">Beranda</a></li>
              <li><a href="#" className="text-light">Politik</a></li>
              <li><a href="#" className="text-light">Ekonomi</a></li>
              <li><a href="#" className="text-light">Olahraga</a></li>
              <li><a href="#" className="text-light">Teknologi</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Kontak</h5>
            <p>Email: info@beritaonline.com</p>
            <p>Telepon: +62 123 456 789</p>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p>&copy; 2023 Berita Online. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

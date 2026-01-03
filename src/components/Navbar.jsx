import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Berita Online</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Beranda</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Politik</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Ekonomi</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Olahraga</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Teknologi</a>
            </li>
          </ul>
          <form className="d-flex">
            <input className="form-control me-2" type="search" placeholder="Cari berita..." aria-label="Search" />
            <button className="btn btn-outline-light" type="submit">Cari</button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React from 'react'
import { Link } from 'react-router-dom';
import { PlusIcon } from 'lucide-react'
const Navbar = () => {
  return (
    <header className="bg-dark border-bottom" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
      <div className="container py-3" style={{ maxWidth: '1152px' }}>
        <div className="d-flex align-items-center justify-content-between">
          <h1 className="fs-2 fw-bold font-monospace" style={{ letterSpacing: '-0.5px', color: '#198754' }}>
            ThinkBoard
          </h1>
         <div className="d-flex align-items-center gap-3">
            <Link to="/create" className="btn btn-success d-flex align-items-center gap-2">
            <PlusIcon style={{ width: '20px', height: '20px' }} />
            <span>New Note</span>
            </Link>
        </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;

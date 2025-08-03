import React from 'react'
import { ZapIcon } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="container mx-auto px-3 py-4" style={{ maxWidth: '1152px' }}>
    <div className="bg-light border rounded-3 shadow" style={{ borderColor: 'rgba(13, 110, 253, 0.3)' }}>
    <div className="d-flex flex-column flex-md-row align-items-center p-4">
      
      <div className="bg-primary-subtle p-3 rounded-circle mb-3 mb-md-0 me-md-3">
        <ZapIcon style={{ width: '40px', height: '40px' }} className="text-primary" />
      </div>
      
      <div className="flex-grow-1 text-center text-md-start">
        <h3 className="fs-4 fw-bold mb-2">Rate Limit Reached</h3>
        <p className="text-body mb-1">
          You've made too many requests in a short period. Please wait a moment.
        </p>
        <p className="text-secondary" style={{ opacity: 0.7 }}>
          Try again in a few seconds for the best experience.
        </p>
      </div>

            </div>
        </div>
    </div>

  )
}

export default RateLimitedUI
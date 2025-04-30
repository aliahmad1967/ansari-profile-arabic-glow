
import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-ansari-black font-tajawal">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 text-ansari-green">404</h1>
        <p className="text-2xl text-ansari-white mb-8">عفواً، الصفحة غير موجودة</p>
        <Link to="/" className="btn-primary inline-flex items-center">
          <span>العودة للصفحة الرئيسية</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

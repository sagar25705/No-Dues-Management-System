// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { User, Building, FileCheck, GraduationCap } from 'lucide-react';

// export default function MainPage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Main content area */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="max-w-4xl mx-auto">
//           {/* Header section - center aligned */}
//           <div className="text-center mb-12">
//             <div className="inline-flex items-center justify-center mb-4">
//               <div className="p-3 bg-blue-600 rounded-lg shadow-sm">
//                 <FileCheck className="w-10 h-10 text-white" />
//               </div>
//             </div>
//             <h1 className="text-4xl font-bold text-blue-600 mb-3">No Dues Management System</h1>
//             <h2 className="text-2xl font-semibold text-gray-800 mb-4">Gautam Buddha University</h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Please select your portal to access the system
//             </p>
//           </div>

//           {/* Login cards */}
//           <div className="grid md:grid-cols-2 gap-6">
//             {/* Student Portal */}
//             <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
//               <div className="p-8">
//                 <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
//                   <div className="p-3 bg-blue-50 rounded-lg">
//                     <User className="w-6 h-6 text-blue-600" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-900">Student Portal</h3>
//                     <p className="text-sm text-gray-500 mt-0.5">For enrolled students</p>
//                   </div>
//                 </div>

//                 <div className="space-y-3 mb-8">
//                   <div className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-700">Track Clearance Status</p>
//                       <p className="text-xs text-gray-500 mt-0.5">Monitor your clearance progress in real-time</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-700">Submit Documents</p>
//                       <p className="text-xs text-gray-500 mt-0.5">Upload required documentation securely</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-700">Download Certificate</p>
//                       <p className="text-xs text-gray-500 mt-0.5">Get your clearance certificate once approved</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex gap-3">
//                   <button 
//                     className="flex-1 px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
//                     onClick={() => navigate('/student/login')}
//                   >
//                     Login
//                   </button>
//                   <button 
//                     className="flex-1 px-4 py-2.5 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
//                     onClick={() => navigate('/student/register')}
//                   >
//                     Register
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* System Portal */}
//             <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
//               <div className="p-8">
//                 <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
//                   <div className="p-3 bg-blue-50 rounded-lg">
//                     <Building className="w-6 h-6 text-blue-600" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-900">System Portal</h3>
//                     <p className="text-sm text-gray-500 mt-0.5">For staff and administrators</p>
//                   </div>
//                 </div>

//                 <div className="space-y-3 mb-8">
//                   <div className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-700">Process Requests</p>
//                       <p className="text-xs text-gray-500 mt-0.5">Review and approve student clearances</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-700">Department Management</p>
//                       <p className="text-xs text-gray-500 mt-0.5">Configure departments and requirements</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-700">Generate Reports</p>
//                       <p className="text-xs text-gray-500 mt-0.5">Access analytics and detailed reports</p>
//                     </div>
//                   </div>
//                 </div>

//                 <button 
//                   className="w-full px-4 py-2.5 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
//                   onClick={() => navigate('/login')}
//                 >
//                   System Login
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Footer information */}
//           <div className="mt-12 text-center">
//             <div className="inline-flex items-center gap-2 px-4 py-3 bg-blue-50 border border-blue-100 rounded-lg">
//               <div className="w-2 h-2 rounded-full bg-blue-600"></div>
//               <p className="text-sm text-gray-700">
//                 Need assistance? Contact <span className="font-medium text-blue-600">support@gbu.ac.in</span> or visit the administration office
//               </p>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


























import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Building, FileCheck, Menu, X, MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram, ChevronDown } from 'lucide-react';

export default function MainPage() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const loginSectionRef = useRef(null);

  const scrollToLogin = () => {
    loginSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar - Purple/Blue Gradient with Animation */}
      <nav className="bg-gradient-to-r from-purple-900 via-purple-800 to-blue-700 shadow-lg border-b fixed top-0 left-0 right-0 z-50 animate-fadeIn">
        <div className="container mx-auto px-2 sm:px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Logo and Titles */}
            <div className="flex items-center space-x-2 sm:space-x-3 animate-slideInLeft">
              <img 
                src="/gbu-logo.jpg" 
                alt="GBU Logo" 
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain hover:scale-110 transition-transform duration-300"
              />
              <div>
                <h1 className="text-xs sm:text-base font-bold text-white">गौतम बुद्ध विश्वविद्यालय</h1>
                <h2 className="text-[10px] sm:text-sm font-bold text-white">GAUTAM BUDDHA UNIVERSITY</h2>
                <p className="text-[8px] sm:text-xs text-blue-200 hidden sm:block">No Dues Management System</p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex space-x-8 text-white text-sm items-center animate-slideInRight">
              <a href="/" className="hover:text-blue-300 font-bold transition-all duration-300 hover:scale-105">Home</a>
              
              {/* About Dropdown */}
              <div className="relative group">
                <button className="hover:text-blue-300 font-bold focus:outline-none transition-all duration-300 hover:scale-105">
                  About
                </button>
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-72 bg-white text-black rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <ul className="py-4 px-3 space-y-2 text-sm">
                    <li><a href="https://www.gbu.ac.in/about/home" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Home</a></li>
                    <li><a href="https://www.gbu.ac.in/about/vision" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Vision & Mission</a></li>
                    <li><a href="https://www.gbu.ac.in/Content/gbudata/about/Profile_ShYogiAdityanath_latest.pdf" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Chancellor's Profile</a></li>
                    <li><a href="https://www.gbu.ac.in/GBU_VC/index.html" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Vice Chancellor's Message</a></li>
                    <li><a href="https://www.gbu.ac.in/about/bodies" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Governing Bodies</a></li>
                    <li><a href="https://www.gbu.ac.in/about/regulatorybodies" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Regulatory Bodies</a></li>
                  </ul>
                </div>
              </div>
              
              {/* Academics Dropdown */}
              <div className="relative group">
                <button className="hover:text-blue-300 font-bold focus:outline-none transition-all duration-300 hover:scale-105">
                  Academics
                </button>
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-[650px] bg-white text-black rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="grid grid-cols-2 gap-8 p-6">
                    <div>
                      <h3 className="text-xs font-bold text-purple-700 mb-2 uppercase">Faculty & Academic Links</h3>
                      <ul className="space-y-2 text-sm">
                        <li><a href="https://faculty.gbu.ac.in/" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Faculty</a></li>
                        <li><a href="https://www.gbu.ac.in/academics/academic-programmes" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Academic Programmes (CBCS)</a></li>
                        <li><a href="https://nss.gbu.ac.in/" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">National Service Scheme (NSS)</a></li>
                        <li><a href="https://www.gbu.ac.in/academics/DASA" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">Direct Admission of Students Abroad (DASA)</a></li>
                        <li><a href="https://www.gbu.ac.in/public/incubation-about" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">GBU Incubation Centre</a></li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-purple-700 mb-2 uppercase">University Schools</h3>
                      <ul className="space-y-2 text-sm">
                        <li><a href="https://www.gbu.ac.in/school/sob" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Biotechnology</a></li>
                        <li><a href="https://www.gbu.ac.in/school/sobs" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Buddhist Studies</a></li>
                        <li><a href="https://www.gbu.ac.in/school/soe" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Engineering</a></li>
                        <li><a href="https://www.gbu.ac.in/school/soh" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Humanities</a></li>
                        <li><a href="https://www.gbu.ac.in/USICT/index.html" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">USICT</a></li>
                        <li><a href="https://www.gbu.ac.in/school/soljg" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Law</a></li>
                        <li><a href="https://www.gbu.ac.in/school/som" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Management</a></li>
                        <li><a href="https://www.gbu.ac.in/school/sovs" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-700 hover:bg-purple-50 px-2 py-1 rounded transition-colors">School of Vocational Studies</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <a href="https://pravesh.gbu.ac.in/" className="hover:text-blue-300 font-bold transition-all duration-300 hover:scale-105">Admissions</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-white p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 space-y-3 animate-slideDown">
              <a href="/" className="block text-white hover:text-blue-300 font-bold py-2 hover:bg-white hover:bg-opacity-10 px-3 rounded transition-all">Home</a>
              
              <div className="space-y-2">
                <p className="text-white font-bold px-3">About</p>
                <div className="pl-4 space-y-2 text-sm">
                  <a href="https://www.gbu.ac.in/about/home" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">Home</a>
                  <a href="https://www.gbu.ac.in/about/vision" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">Vision & Mission</a>
                  <a href="https://www.gbu.ac.in/Content/gbudata/about/Profile_ShYogiAdityanath_latest.pdf" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">Chancellor's Profile</a>
                  <a href="https://www.gbu.ac.in/GBU_VC/index.html" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">Vice Chancellor's Message</a>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-white font-bold px-3">Academics</p>
                <div className="pl-4 space-y-2 text-sm">
                  <a href="https://faculty.gbu.ac.in/" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">Faculty</a>
                  <a href="https://www.gbu.ac.in/academics/academic-programmes" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">Academic Programmes</a>
                  <a href="https://www.gbu.ac.in/school/soe" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">School of Engineering</a>
                  <a href="https://www.gbu.ac.in/USICT/index.html" target="_blank" rel="noopener noreferrer" className="block text-blue-200 hover:text-white px-3 py-1 hover:bg-white hover:bg-opacity-10 rounded transition-all">USICT</a>
                </div>
              </div>

              <a href="https://pravesh.gbu.ac.in/" className="block text-white hover:text-blue-300 font-bold py-2 hover:bg-white hover:bg-opacity-10 px-3 rounded transition-all">Admissions</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Video Section */}
      <div className="relative h-screen w-full overflow-hidden mt-16">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/GAURIBG.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        

        
        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 animate-fadeInUp">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 animate-slideInUp shadow-text">
            Globally Acclaimed University
          </h1>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 animate-slideInUp animation-delay-200 shadow-text">
            in Delhi-NCR
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-4 animate-slideInUp animation-delay-400 max-w-4xl shadow-text">
            Established by the Uttar Pradesh Gautam Buddha University Act 2002 UP Act No. 9 of 2002
          </p>
          <p className="text-base sm:text-lg md:text-xl text-blue-200 mb-8 animate-slideInUp animation-delay-600 shadow-text">
            Approved by UGC under Section 12-B & NAAC accredited
          </p>
          
          {/* Scroll Down Button */}
          <button 
            onClick={scrollToLogin}
            className="mt-8 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-full shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 animate-bounce-slow flex items-center gap-2"
          >
            Scroll for Login
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>

      {/* Main Login Section */}
      <main ref={loginSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto">
          {/* Header section */}
          <div className="text-center mb-12 animate-fadeInUp">
            <div className="inline-flex items-center justify-center mb-4 animate-bounceIn">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <FileCheck className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 animate-slideInUp">
              No Dues Management System
            </h1>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 animate-slideInUp animation-delay-200">Gautam Buddha University</h2>
            <p className="text-gray-600 max-w-2xl mx-auto animate-slideInUp animation-delay-400">
              Please select your portal to access the system
            </p>
          </div>

          {/* Login cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Student Portal */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slideInLeft">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                  <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg hover:scale-110 transition-transform duration-300">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Student Portal</h3>
                    <p className="text-sm text-gray-500 mt-0.5">For enrolled students</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Track Clearance Status</p>
                      <p className="text-xs text-gray-500 mt-0.5">Monitor your clearance progress in real-time</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Submit Documents</p>
                      <p className="text-xs text-gray-500 mt-0.5">Upload required documentation securely</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Download Certificate</p>
                      <p className="text-xs text-gray-500 mt-0.5">Get your clearance certificate once approved</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    className="flex-1 px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 hover:border-blue-500 transition-all duration-300 transform hover:scale-105"
                    onClick={() => navigate('/student/login')}
                  >
                    Login
                  </button>
                  <button 
                    className="flex-1 px-4 py-2.5 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                    onClick={() => navigate('/student/register')}
                  >
                    Register
                  </button>
                </div>
              </div>
            </div>

            {/* System Portal */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slideInRight">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                  <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg hover:scale-110 transition-transform duration-300">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">System Portal</h3>
                    <p className="text-sm text-gray-500 mt-0.5">For staff and administrators</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Process Requests</p>
                      <p className="text-xs text-gray-500 mt-0.5">Review and approve student clearances</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Department Management</p>
                      <p className="text-xs text-gray-500 mt-0.5">Configure departments and requirements</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Generate Reports</p>
                      <p className="text-xs text-gray-500 mt-0.5">Access analytics and detailed reports</p>
                    </div>
                  </div>
                </div>

                <button 
                  className="w-full px-4 py-2.5 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                  onClick={() => navigate('/login')}
                >
                  System Login
                </button>
              </div>
            </div>
          </div>

          {/* Footer information */}
          <div className="mt-12 text-center animate-fadeInUp animation-delay-800">
            <div className="inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
              <p className="text-sm text-gray-700">
                Need assistance? Contact <span className="font-medium text-blue-600 hover:text-purple-600 transition-colors">support@gbu.ac.in</span> or visit the administration office
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-50 via-blue-50 to-purple-50 border-t border-gray-200 shadow-inner">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-4 animate-fadeInUp">
              <div className="flex items-center space-x-3">
                <img src="/gbu-logo.jpg" alt="GBU Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-contain hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900">Gautam Buddha University</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Face Detection System</p>
                </div>
              </div>
              <div className="text-xs sm:text-sm text-gray-600 space-y-2">
                <div className="flex items-start space-x-2 hover:text-purple-600 transition-colors duration-200">
                  <MapPin className="h-4 w-4 mt-1 text-purple-500 flex-shrink-0" />
                  <div>
                    <p>Yamuna Expressway</p>
                    <p>Greater NOIDA, Gautam Budh Nagar</p>
                    <p>Uttar Pradesh-201312 (INDIA)</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 hover:text-purple-600 transition-colors duration-200">
                  <Phone className="h-4 w-4 text-purple-500 flex-shrink-0" />
                  <span>Phone No: 0120-2344200</span>
                </div>
                <p className="text-xs">(During office hours 9:30 am-5:30 pm)</p>
              </div>
            </div>

            <div className="space-y-4 animate-fadeInUp animation-delay-200">
              <h4 className="text-base sm:text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Portal Features</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                <li><a href="https://gbu-facelearn.vercel.app/" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Face Recognition Attendance Portal </a></li>
                <li><a href="https://gbu-facelearn.vercel.app/" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Attendance Tracking</a></li>
                <li><a href="http://localhost:5173/student/dashboard" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Student Dashboard</a></li>
                <li><a href="https://faculty.gbu.ac.in/" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Teacher Portal</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Admin Management</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Real-time Reports</a></li>
              </ul>
            </div>

            <div className="space-y-4 animate-fadeInUp animation-delay-400">
              <h4 className="text-base sm:text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Quick Links</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                <li><a href="https://www.gbu.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">University Website</a></li>
                <li><a href="https://www.gbu.ac.in/page/academicCalender" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Academic Calendar</a></li>
                <li><a href="https://gbu.samarth.edu.in/index.php/site/login" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Student Portal</a></li>
                <li><a href="https://faculty.gbu.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition-all duration-200 hover:pl-2 inline-block">Faculty Portal</a></li>
              </ul>
            </div>

            <div className="space-y-4 animate-fadeInUp animation-delay-600">
              <h4 className="text-base sm:text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Connect With Us</h4>
              <div className="text-xs sm:text-sm text-gray-600 space-y-2">
                <div className="flex items-center space-x-2 hover:text-purple-600 transition-colors duration-200">
                  <Mail className="h-4 w-4 text-purple-500 flex-shrink-0" />
                  <span className="break-all">attendance@gbu.ac.in</span>
                </div>
              </div>
              
              <div className="flex space-x-4 pt-2">
                <a href="mailto:info@gbu.ac.in" className="text-purple-600 hover:text-purple-700 transform hover:scale-125 transition-all duration-300">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
                </a>
                <a href="https://www.facebook.com/gbugrnoida.dic/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transform hover:scale-125 transition-all duration-300">
                  <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />
                </a>
                <a href="https://x.com/gbugrnoida" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-500 transform hover:scale-125 transition-all duration-300">
                  <Twitter className="h-5 w-5 sm:h-6 sm:w-6" />
                </a>
                <a href="https://www.youtube.com/channel/UCOfkhzLuMRTfqSKMFr9LBCA" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 transform hover:scale-125 transition-all duration-300">
                  <Youtube className="h-5 w-5 sm:h-6 sm:w-6" />
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700 transform hover:scale-125 transition-all duration-300">
                  <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300 mt-6 sm:mt-8 pt-4 sm:pt-6 flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-gray-600 space-y-4 md:space-y-0">
            <p className="text-center md:text-left">© 2025 - Gautam Buddha University. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center space-x-4 sm:space-x-6">
              <a href="#" className="hover:text-purple-600 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-purple-600 transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-purple-600 transition-colors duration-200">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Add Custom CSS for Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInLeft {
          from { transform: translateX(-50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideInRight {
          from { transform: translateX(50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideInUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        .animate-fadeIn { animation: fadeIn 1s ease-in-out; }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.8s ease-out; }
        .animate-slideInUp { animation: slideInUp 1s ease-out; }
        .animate-slideDown { animation: slideDown 0.3s ease-out; }
        .animate-bounceIn { animation: bounceIn 1s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out; }
        .animate-bounce-slow { animation: bounce 2s infinite; }
        
        .animation-delay-200 { animation-delay: 0.2s; animation-fill-mode: both; }
        .animation-delay-400 { animation-delay: 0.4s; animation-fill-mode: both; }
        .animation-delay-600 { animation-delay: 0.6s; animation-fill-mode: both; }
        .animation-delay-800 { animation-delay: 0.8s; animation-fill-mode: both; }
        
        .shadow-text {
          text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </div>
  );
}

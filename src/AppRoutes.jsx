import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Services from './Pages/Services';
import Industry from './Pages/Industry';
import About from './Pages/About';
import Contactus from './Pages/Contactus';
import Career from './Pages/Career';
import Outsourcing from './Pages/Outsourcing';
import WebsiteDesign from './ServiceCard/WebsiteDesign';
import DigitalMarketingSolutions from './ServiceCard/DigitalMarketingSolutions';
import InfluencerMarketing from './ServiceCard/InfluencerMarketing';
import BrandDesign from './ServiceCard/BrandDesign';
import MobileAppDevelopment from './ServiceCard/MobileAppDevelopment';
import WebHosting from './ServiceCard/WebHosting';
import EmailSupport from './ServiceCard/EmailSupport';
import DigitalSecurity from './ServiceCard/DigitalSecurity';
import PaymentGatewayIntegration from './ServiceCard/PaymentGatewayIntegration';
import Pharmaceuticals from './IndustryCard/Pharmaceuticals';
import Electrical from './IndustryCard/Electrical';
import Ecommerce from './IndustryCard/E-commerce';
import Infrastructure from './IndustryCard/Infrastructure';
import Agritech from './IndustryCard/Agritech';
import Architects from './IndustryCard/Architects';
import SMEs from './IndustryCard/SMEs';
import Electronics from './IndustryCard/Electronics';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/aboutus" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/industries" element={<Industry />} />
      <Route path="/outsourcing" element={<Outsourcing />} />
      <Route path="/career" element={<Career />} />
      <Route path="/contact" element={<Contactus />} />
      <Route path='/services/websitedesign' element={<WebsiteDesign />} />
      <Route path='/services/digitalmarketingsolutions' element={<DigitalMarketingSolutions />} />
      <Route path='/services/influencermarketing' element={<InfluencerMarketing />} />
      <Route path='/services/branddesign' element={<BrandDesign />} />
      <Route path='/services/mobileAppdevelopment' element={<MobileAppDevelopment />} />
      <Route path='/services/webhosting' element={<WebHosting />} />
      <Route path='/services/emailsupport' element={<EmailSupport />} />
      <Route path='/services/digitalsecurity' element={<DigitalSecurity />} />
      <Route path='/services/payment&smsgatewayintegration' element={<PaymentGatewayIntegration />} />
      <Route path='/industries/pharmaceuticals' element={<Pharmaceuticals />} />
      <Route path='/industries/electrical' element={<Electrical />} />
      <Route path='/industries/e-commerce' element={<Ecommerce />} />
      <Route path='/industries/infrastructure' element={<Infrastructure />} />
      <Route path='/industries/agritech' element={<Agritech />} />
      <Route path='/industries/architecture' element={<Architects />} />
      <Route path='/industries/smes' element={<SMEs />} />
      <Route path='/industries/technology' element={<Electronics />} />
      {/* Add more routes as needed */}
    </Routes>
  );
};

export default AppRoutes;

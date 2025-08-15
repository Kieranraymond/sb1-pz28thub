import React from 'react';
import { Shield, Lock, Eye, UserCheck, FileText, AlertCircle } from 'lucide-react';

const Privacy = () => {
  const sections = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Information We Collect",
      content: [
        "Personal identification information (name, email, phone number)",
        "Health and fitness data (weight, measurements, goals)",
        "Payment information (processed securely through Stripe)",
        "Usage data (website interactions, session recordings)",
        "Device information (browser type, IP address, location data)"
      ]
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: "How We Use Your Information",
      content: [
        "Provide personalized training and nutrition services",
        "Process payments and manage your account",
        "Send appointment reminders and important updates",
        "Improve our services and website functionality",
        "Comply with legal obligations and protect our rights"
      ]
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: "Information Sharing",
      content: [
        "We never sell your personal information to third parties",
        "Partner professionals may access relevant health data with consent",
        "Service providers (payment processors, email services) under strict agreements",
        "Legal authorities when required by law or to protect safety",
        "Business transfers (mergers, acquisitions) with continued protection"
      ]
    },
    {
      icon: <UserCheck className="h-6 w-6" />,
      title: "Your Rights",
      content: [
        "Access and review your personal information",
        "Request corrections to inaccurate data",
        "Delete your account and associated data",
        "Opt-out of marketing communications",
        "Data portability to another service provider"
      ]
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-lg text-gray-600">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <div className="text-sm text-gray-500 mt-4">
            Last updated: January 15, 2025
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-12">
          <div className="flex items-start space-x-4">
            <AlertCircle className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-blue-900 mb-2">Our Commitment to Privacy</h2>
              <p className="text-blue-800">
                At Maxivus, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our website, 
                services, and mobile applications.
              </p>
            </div>
          </div>
        </div>

        {/* Main Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gray-100 p-3 rounded-lg text-gray-600">
                  {section.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
              </div>
              
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Data Security */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 mt-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-green-100 p-3 rounded-lg text-green-600">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-green-900">Data Security</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-green-900 mb-3">Technical Safeguards</h3>
              <ul className="space-y-2 text-green-800">
                <li>• SSL encryption for all data transmission</li>
                <li>• Secure cloud storage with encryption at rest</li>
                <li>• Regular security audits and penetration testing</li>
                <li>• Multi-factor authentication for staff access</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-green-900 mb-3">Administrative Safeguards</h3>
              <ul className="space-y-2 text-green-800">
                <li>• Limited access on a need-to-know basis</li>
                <li>• Regular staff training on privacy practices</li>
                <li>• Incident response procedures</li>
                <li>• Vendor agreements with privacy requirements</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cookies and Tracking */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
              <FileText className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Cookies and Tracking</h2>
          </div>
          
          <div className="space-y-4 text-gray-700">
            <p>
              We use cookies and similar tracking technologies to enhance your experience on our website. 
              These technologies help us understand how you use our services and improve functionality.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Essential Cookies</h4>
                <p className="text-sm text-gray-600">Required for basic website functionality and security.</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Analytics Cookies</h4>
                <p className="text-sm text-gray-600">Help us understand website usage and improve performance.</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Marketing Cookies</h4>
                <p className="text-sm text-gray-600">Used to deliver relevant advertisements and track campaigns.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-900 text-white rounded-xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-6">Questions About Privacy?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Contact Our Privacy Team</h3>
              <div className="space-y-2 text-gray-300">
                <p>Email: privacy@maxivus.com</p>
                <p>Phone: (555) 123-4567</p>
                <p>Mail: 123 Fitness Street, City, State 12345</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Your Rights</h3>
              <p className="text-gray-300 text-sm">
                You have the right to access, correct, or delete your personal information. 
                Contact us to exercise these rights or if you have any concerns about how 
                we handle your data.
              </p>
            </div>
          </div>
        </div>

        {/* Updates */}
        <div className="text-center mt-12 p-6 bg-gray-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-2">Policy Updates</h3>
          <p className="text-gray-600 text-sm">
            We may update this Privacy Policy from time to time. We will notify you of any material changes 
            by posting the new policy on this page and updating the "Last updated" date. We encourage you to 
            review this policy periodically.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
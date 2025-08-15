import React from 'react';
import { FileText, AlertTriangle, CheckCircle, XCircle, Scale, Users } from 'lucide-react';

const Terms = () => {
  const sections = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Service Agreement",
      content: [
        "Personal training services are provided by certified fitness professionals",
        "All sessions must be scheduled in advance through our booking system",
        "Cancellations require 24-hour notice to avoid charges",
        "Clients must complete health screening before beginning any program",
        "We reserve the right to refuse service for safety or behavioral reasons"
      ]
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Client Responsibilities",
      content: [
        "Provide accurate health information and disclose medical conditions",
        "Follow safety guidelines and trainer instructions during sessions",
        "Arrive on time and prepared for scheduled appointments",
        "Maintain respectful behavior toward staff and other clients",
        "Pay for services according to agreed payment terms"
      ]
    },
    {
      icon: <XCircle className="h-6 w-6" />,
      title: "Prohibited Activities",
      content: [
        "Using our facilities or services while under the influence of drugs or alcohol",
        "Engaging in harassment, discrimination, or inappropriate behavior",
        "Sharing login credentials or allowing unauthorized access to your account",
        "Recording or photographing other clients without explicit consent",
        "Using our services for any illegal or unauthorized purposes"
      ]
    },
    {
      icon: <Scale className="h-6 w-6" />,
      title: "Liability and Disclaimers",
      content: [
        "Fitness activities involve inherent risks of injury or health complications",
        "Clients participate in all activities at their own risk and discretion",
        "We maintain liability insurance but recommend clients have their own coverage",
        "Results are not guaranteed and vary based on individual effort and compliance",
        "We are not liable for indirect, consequential, or punitive damages"
      ]
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-lg text-gray-600">
            Please read these terms carefully before using our services. By using Maxivus, you agree to these terms.
          </p>
          <div className="text-sm text-gray-500 mt-4">
            Last updated: January 15, 2025
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-12">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-yellow-900 mb-2">Important Notice</h2>
              <p className="text-yellow-800">
                These Terms of Service constitute a legally binding agreement between you and Maxivus. 
                By accessing or using our services, you acknowledge that you have read, understood, and agree 
                to be bound by these terms. If you do not agree, please discontinue use of our services.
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

        {/* Payment Terms */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 mt-12">
          <h2 className="text-2xl font-bold text-green-900 mb-6">Payment Terms</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-green-900 mb-4">Payment Methods</h3>
              <ul className="space-y-2 text-green-800">
                <li>• Credit and debit cards (Visa, MasterCard, American Express)</li>
                <li>• PayPal and digital wallet payments</li>
                <li>• Bank transfers for package deals</li>
                <li>• Corporate billing arrangements available</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-green-900 mb-4">Billing Policies</h3>
              <ul className="space-y-2 text-green-800">
                <li>• Payment is due at time of service or booking</li>
                <li>• Package deals must be paid in full upfront</li>
                <li>• Late fees may apply to overdue accounts</li>
                <li>• Refunds subject to our cancellation policy</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Health and Safety */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 mt-12">
          <h2 className="text-2xl font-bold text-red-900 mb-6">Health and Safety Requirements</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-red-900 mb-3">Medical Clearance</h3>
              <p className="text-red-800">
                Clients with pre-existing medical conditions, injuries, or health concerns must obtain 
                medical clearance from a qualified healthcare provider before participating in any fitness program. 
                This includes but is not limited to heart conditions, joint problems, pregnancy, or recent surgeries.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-red-900 mb-3">Emergency Procedures</h3>
              <p className="text-red-800">
                In case of injury or medical emergency during training, we will provide immediate first aid 
                and contact emergency services if necessary. Clients are responsible for informing us of any 
                allergies, medications, or emergency contacts.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-red-900 mb-3">Assumption of Risk</h3>
              <p className="text-red-800">
                By participating in our fitness programs, you acknowledge that physical exercise involves 
                inherent risks including but not limited to muscle strains, joint injuries, cardiovascular 
                events, and other potential health complications. You assume full responsibility for these risks.
              </p>
            </div>
          </div>
        </div>

        {/* Intellectual Property */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Intellectual Property</h2>
          
          <div className="space-y-4 text-gray-700">
            <p>
              All content on our website, including but not limited to text, graphics, logos, images, 
              workout plans, and software, is the property of FitScale Pro and is protected by copyright, 
              trademark, and other intellectual property laws.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Permitted Use</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Personal, non-commercial use of our services</li>
                  <li>• Downloading materials for your own training</li>
                  <li>• Sharing success stories with proper attribution</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Prohibited Use</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Reproducing or distributing our content commercially</li>
                  <li>• Reverse engineering our software or systems</li>
                  <li>• Using our trademarks without written permission</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Termination */}
        <div className="bg-gray-100 rounded-xl p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Service Termination</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Client Termination</h3>
              <p className="text-gray-700 text-sm mb-4">
                You may terminate your service agreement at any time by providing written notice. 
                Refunds for unused services will be processed according to our refund policy.
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• 30-day notice for ongoing programs</li>
                <li>• Immediate termination for single sessions</li>
                <li>• Prorated refunds where applicable</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Our Right to Terminate</h3>
              <p className="text-gray-700 text-sm mb-4">
                We reserve the right to terminate services immediately for violations of these terms, 
                non-payment, or behavior that compromises safety or disrupts our operations.
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Violation of safety protocols</li>
                <li>• Inappropriate behavior or harassment</li>
                <li>• Non-payment of fees</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-900 text-white rounded-xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-6">Questions About These Terms?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Legal Department</h3>
              <div className="space-y-2 text-gray-300">
                <p>Email: legal@maxivus.com</p>
                <p>Phone: (555) 123-4567</p>
                <p>Mail: 123 Fitness Street, City, State 12345</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Dispute Resolution</h3>
              <p className="text-gray-300 text-sm">
                Any disputes arising from these terms will be resolved through binding arbitration 
                in accordance with the rules of the American Arbitration Association. 
                The arbitration will take place in our home jurisdiction.
              </p>
            </div>
          </div>
        </div>

        {/* Acknowledgment */}
        <div className="text-center mt-12 p-6 bg-blue-50 rounded-xl">
          <h3 className="font-semibold text-blue-900 mb-2">Acknowledgment</h3>
          <p className="text-blue-800 text-sm">
            By using our services, you acknowledge that you have read and understood these Terms of Service 
            and agree to be bound by them. These terms may be updated from time to time, and continued use 
            of our services constitutes acceptance of any changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
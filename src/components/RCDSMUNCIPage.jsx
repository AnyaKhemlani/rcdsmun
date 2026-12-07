import { useState } from 'react'

function RCDSMUNCIPage() {
  const [showPopup, setShowPopup] = useState(false)
  const [selectedCommittee, setSelectedCommittee] = useState(null)

  const committees = {
    "General Assembly": [
      { 
        name: "Economic and Financial Affairs Council (ECOFIN)", 
        chairs: "Stephen Pinder and Felipe Quintero Ochoa",
        topic: "Ethics of Artificial Intelligence in Business",
        banner: "/media/ECOFIN.jpeg",
        guide: "/media/background_guides/ECOFIN_background_guide.pdf"
      }
    ],
    "Specialized Committee": [
      { 
        name: "United Nations Entity for Gender Equality and the Empowerment of Women (UN Women)", 
        chairs: "Karter de la Fuente, Val He, and Ellora Shah",
        topic: "The Equal Pay Act",
        banner: "/media/UNWOMEN.jpeg",
        guide: "/media/background_guides/UNWomen_background_guide.pdf"
      }
    ],
    "Crisis Committee": [
      { 
        name: "House Un-American Activities Committee (HUAC)", 
        chairs: "Xavier Reilly and Alison Gipstein",
        topic: "The Cold War & McCarthyism",
        banner: "/media/HUAC.jpeg",
        guide: "/media/background_guides/HUAC_background_guide.pdf"
      }
    ]
  }

  const handleCommitteeClick = (committee) => {
    setSelectedCommittee(committee)
    setShowPopup(true)
  }

  const closePopup = () => {
    setShowPopup(false)
    setSelectedCommittee(null)
  }

  return (
    <div className="bg-blue-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <h1 className="text-5xl font-bold text-navy mb-2 text-center">RCDSMUNC I</h1>
        <p className="text-xl text-navy text-center mb-8">Saturday, April 18th, 2026</p>

        {/* Archive Banner */}
        <div className="bg-navy text-white rounded-xl shadow-lg p-6 mb-8 text-center">
          <p className="text-lg">
            This page is an archive of our inaugural Rye Country Day School Model United Nations Conference.
          </p>
        </div>

        {/* Letter from the Secretariat */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-navy mb-6 text-center">
            Letter from the Secretariat
          </h2>
          <p className="text-navy mb-4 leading-relaxed">
            Dear Delegates and Faculty Advisors, 
          </p>
          <p className="text-navy mb-4 leading-relaxed">
            We are honored and excited to invite you to the inaugural Rye Country Day School Model United Nations Conference (RCDSMUNC I), which will take place on Saturday, April 18th, 2026. RCDS is thrilled to have such an incredible group of students on campus, working together to find solutions to real world issues. 
          </p>
          <p className="text-navy mb-4 leading-relaxed">
            The Secretariat, along with our faculty advisor, Mr. Murray, have been working diligently over the past year to coordinate our first conference. Our goal for RCDSMUNC I is to inspire delegates to collaborate while developing their knowledge on impactful global problems. 
          </p>
          <p className="text-navy mb-4 leading-relaxed">
            Our three committees cover a variety of topics, including the ethics of AI in business, the Equal Pay Act, and the Cold War. 
          </p>
          <p className="text-navy mb-4 leading-relaxed">
            Registration is now open, and each school is welcome to bring up to thirty delegates, so please reserve your students' spots here. We encourage you all to reach out to your chairs with any questions or concerns, and we wish everyone an amazing conference. Good luck!
          </p>
          <p className="text-navy leading-relaxed">
            Best,
          </p>
          <p className="text-navy leading-relaxed">
            Zara Khemlani & Kevin Neilinger 
          </p>
          <p className="text-navy leading-relaxed">
            Secretaries-General of RCDSMUNC I
          </p>
        </div>

        {/* Committees */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-navy mb-8 text-center">Committees</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(committees).map(([category, comms]) => (
              <div key={category}>
                <h3 className="text-2xl font-bold text-navy mb-6 text-center">
                  {category}
                </h3>
                <div className="space-y-6">
                  {comms.map((committee, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleCommitteeClick(committee)}
                      className="w-full bg-blue-50 hover:bg-blue-100 rounded-lg overflow-hidden transition-all hover:shadow-lg text-left"
                    >
                      <img 
                        src={committee.banner} 
                        alt={`${committee.name} banner`}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-6">
                        <h4 className="text-navy font-bold text-lg mb-2">{committee.name}</h4>
                        <p className="text-navy mb-1">
                          <span className="font-semibold">Chairs:</span> {committee.chairs}
                        </p>
                        <p className="text-navy">
                          <span className="font-semibold">Topic:</span> {committee.topic}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Keynote Speaker */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-navy mb-6 text-center">Keynote Speaker</h2>
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-64 h-64 flex-shrink-0">
              <img 
                src="/media/Lilli_de_Brito_Schindler.png" 
                alt="Lilli de Brito Schindler"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold text-navy mb-2">Lilli de Brito Schindler</h3>
              <p className="text-navy font-semibold mb-4">Chief, Group Programmes & Public Inquiries Units, UN Department of Global Communications</p>
              <p className="text-navy leading-relaxed">
                Lilli de Brito Schindler works at the United Nations in the Department of Global Communications, where she is the Chief of the Group Programmes and the Public Inquiries Units in the Visitors Services Section/Outreach Division. Since joining the UN in 1993, she has worked in several offices in the Department of Global Communications, including the Office of the Spokesperson for the Secretary-General, the NGO Section, and the Academic Impact Office. Lilli graduated from Rye Country Day School, which she attended for 14 years, in 1983. She received her B.A. in International Relations from Brown University in 1987 and her M.A. in International Affairs from the School of International and Public Affairs at Columbia University in 1990. Lilli began her involvement in Model UN in 9th grade at RCDS and continued throughout high school and college, including serving as the Secretary-General of the National Model UN, the largest global Model UN conference for college students, in 1987. In her current role at the UN, she works closely with Model UN organizations and seeks to educate students and teachers about the UN's work. Lilli raised her family in Rye, NY, and currently resides in Greenwich, CT.
              </p>
            </div>
          </div>
        </div>

        {/* Schedule + Logistics */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-navy mb-4">Schedule</h2>
            <div className="text-navy space-y-3">
              <p><strong>Registration:</strong> 8:15am - 8:45am</p>
              <p><strong>Opening Ceremonies:</strong> 9:00am - 9:45am</p>
              <p><strong>Committee Session I:</strong> 10:00am - 12:30pm</p>
              <p><strong>Lunch:</strong> 12:30pm - 1:30pm</p>
              <p><strong>Committee Session II:</strong> 1:30pm - 4:00pm</p>
              <p><strong>Committee Session III:</strong> 4:00pm - 5:00pm</p>
              <p><strong>Closing Ceremonies:</strong> 5:15pm - 5:45pm</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-navy mb-4">Logistics</h2>
            <div className="text-navy space-y-3">
              <p><strong>Date:</strong> April 18th, 2026</p>
              <p><strong>Location:</strong> 3 Cedar St, Rye, NY 10580</p>
              <p><strong>Registration Fee:</strong> $40 per delegate</p>
              <p><strong>Lunch:</strong> Provided</p>
              <p><strong>Dress Code:</strong> Western Business Attire</p>
              <p><strong>Parking:</strong> Available on campus</p>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-navy mb-4">Additional Information</h2>
          <p className="text-navy leading-relaxed mb-4">
            RCDSMUNC I will bring together delegates from across the region to engage in meaningful diplomatic discussions and negotiations. This conference offers an excellent opportunity for both novice and experienced delegates to develop their skills.
          </p>
          <p className="text-navy leading-relaxed mb-4">
            <strong>Position Papers: </strong>Position papers are required to be eligible for an award at RCDSMUNC I. Please limit your paper to no more than two pages including a bibliography (Times New Roman size 12, 1.5 spacing). Please email your position paper to both of the chairs of your committee as a PDF. As a reminder, AI use is strictly prohibited in all writings.
          </p>
          <p className="text-navy leading-relaxed mb-4">
            <strong>AI Use Policy:</strong> Please note that there is a zero tolerance policy for Artificial Intelligence use at RCDSMUNC I for any written work, including but not limited to position papers, working documents, and resolutions. If a student's work is flagged for AI use or plagiarism, the student will be immediately disqualified from earning a delegation award, and their faculty advisor will be notified.
          </p>
          <p className="text-navy leading-relaxed">
            For questions or more information, please contact us at zara_khemlani@ryecountryday.org and kevin_neilinger@ryecountryday.org (and cc our faculty advisor, daniel_murray@ryecountryday.org)
          </p>
        </div>
      </div>

      {/* Popup Modal with PDF */}
      {showPopup && selectedCommittee && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closePopup}
        >
          <div 
            className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[95vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200 flex justify-between items-start flex-shrink-0">
              <div>
                <h3 className="text-2xl font-bold text-navy mb-2">
                  {selectedCommittee.name}
                </h3>
                <p className="text-navy">
                  <span className="font-semibold">Topic:</span> {selectedCommittee.topic}
                </p>
              </div>
              <button onClick={closePopup} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* PDF Viewer */}
            <div className="flex-grow overflow-hidden min-h-0">
              <iframe
                src={selectedCommittee.guide}
                className="w-full h-full"
                title="Background Guide"
              />
            </div>

            {/* Footer with Download Button */}
            <div className="p-6 border-t border-gray-200 flex justify-between items-center flex-shrink-0">
              <a
                href={selectedCommittee.guide}
                download
                className="bg-navy text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition inline-flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Background Guide
              </a>
              <button onClick={closePopup} className="text-gray-600 hover:text-gray-800 font-semibold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RCDSMUNCIPage
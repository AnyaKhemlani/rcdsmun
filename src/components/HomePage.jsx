import { useState, useEffect } from 'react'

function HomePage() {
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  
  const topics = [
    // Helena - this is for the typewriter thing at the top. It shuffles through these after the "Introducing: "
    "Zara Khemlani (Co-President)",
    "Kevin Neilinger (Co-President)",
    "Lillian Pereira (Vice President)",
    "Xavier Reilly (Co-Treasurer)",
    "Harold Eylward (Co-Treasurer)",
    "Alicia Levy (Social Media Manager)",
    "Helena Pierry (Website Manager)",
    "Olivia Pierry (Middle School Outreach Coordinator)"
  ]
  
  const stats = [
    // this is where you will update the "big numbers" lol - you could try to automate the awards to total from the conferences below but lowk that may be overkill
    { number: "5", label: "Conferences" },
    { number: "80", label: "Members" },
    { number: "14", label: "Awards Won in 2026–27" }
  ]

  const conferences = [
    // you can add in conferences or get rid of them here
    { name: "GHSMUN", date: "October 24th" },
    { name: "HoMMUNC", date: "November 1st" },
    { name: "SHCMUN", date: "December 6th" },
    { name: "CMUNCE", date: "January 14th - 17th" },
    { name: "RCDSMUNC", date: "April 3rd" }
  ]

  const awardsByConference = [
    {
      conference: "GHSMUN",
      date: "October 24th, 2026",
      awards: [
        { winner: "Ian Zhao ‘30", award: "Best Delegate", role: "Imam Yahya of Yemen in the 1916 Arab Revolt" },
        { winner: "Grant Dinger ‘28", award: "Outstanding Delegate", role: "Emir Ibn Saud in the 1916 Arab Revolt" },
        { winner: "Hannah Lewis ‘28", award: "Honorable Mention", role: "Ecuador in the Global Housing Crisis" },
        { winner: "Jordanna Ponticelli ‘30", award: "Verbal Commendation", role: "the Netherlands in the Global Housing Crisis" }
      ],
      note: "Kevin Neilinger ‘27, Zara Khemlani ‘27, and Lillian Pereira ‘27 served as Chairs and Crisis Backroom Workers."
    },
    {
      conference: "HoMMUNC",
      date: "November 1st, 2026",
      awards: [
        { winner: "Zara Khemlani ‘27", award: "Honorable Mention", role: "Turkey in ECOFIN" },
        { winner: "Kevin Neilinger ‘27", award: "Verbal Commendation", role: "Egypt in IMF" },
        { winner: "Lavi Dao ‘29 & Ryan Chaice ‘29", award: "Verbal Commendation", role: "Japan in SOCHUM" },
        { winner: "Xavier Reilly ‘27 & Jayan Kesavan ‘30", award: "Verbal Commendation", role: "Egypt in SOCHUM" }
      ]
    },
    {
      conference: "SHCMUN",
      date: "December 6th, 2026",
      awards: [
        { winner: "Lillian Pereira ‘27 ", award: "Best Delegate", role: "Johanna Mason in the Hunger Games Post-Rebellion Council" },
        { winner: "Jayan Kasavan ‘30 and Jordana Ponticelli ‘30", award: "Best Delegates", role: "Thailand in Legal Policies in Human Trafficking" },
        { winner: "Kevin Neilinger ‘27", award: "Outstanding Delegate", role: "The Kingdom of Spain in the Pre-Revolutionary Crisis " },
        { winner: "Elias Taylor ‘30 and Ogden Hammond ‘29", award: "Outstanding Delegates", role: "Germany in Legal Policies in Human Trafficking" },
        { winner: "Zara Khemlani ‘27", award: "Honorable Mention", role: "The Iroquois Confederacy in the Pre-Revolutionary Crisis" },
        { winner: "Olivia Pierry ‘29", award: "Honorable Mention", role: "Katniss Everdeen in the Hunger Games Post-Rebellion Council" }
      ]
    },
    // { EXAMPLE FOR HELENA!
    //   conference: "name",
    //   date: "date",
    //   awards: [
    //     {winner: "name and year", award: "award title", role: "role played in conference"}
    //   ]
    // }
  ]
  
//EVERYTHING BELOW HERE DON'T TOUCH IN MAIN WITHOUT ANYA PLS 
//do experimenting in your own branch and we can review things together! tysm.
  useEffect(() => {
    const currentTopic = topics[currentTopicIndex]
    const typingSpeed = isDeleting ? 50 : 100
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayedText.length < currentTopic.length) {
          setDisplayedText(currentTopic.slice(0, displayedText.length + 1))
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        // Deleting
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1))
        } else {
          // Finished deleting, move to next topic
          setIsDeleting(false)
          setCurrentTopicIndex((prev) => (prev + 1) % topics.length)
        }
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, currentTopicIndex])

  return (
    <div>
      {/* Full Screen Video/Logo Section */}
      <div className="relative h-[95vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
        >
          <source src="/media/RCDSbackground.mov" type="video/mp4" />
        </video>

        {/* White overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-40"></div>
        
        {/* Club Crest */}
        <div className="relative z-10 flex flex-col items-center -mt-20">
          <img 
            src="/media/DarkBlue.png" 
            alt="RCDS Model UN Crest" 
            className="w-48 h-48 md:w-72 md:h-72 object-contain drop-shadow-2xl"
          />
          
          {/* Typewriter Text */}
          <div className="mt-8 text-center px-4">
            <h2 className="text-2xl md:text-4xl font-bold text-navy">
              Introducing: <span className="text-navy">{displayedText}</span>
              <span className="animate-pulse">|</span>
            </h2>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 z-10 text-navy text-xl font-semibold animate-bounce">
          Scroll to Learn More
        </div>
      </div>

      {/* By the Numbers */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy mb-12 text-center">By the Numbers</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-6xl md:text-7xl font-bold text-navy mb-4">
                  {stat.number}
                </div>
                <div className="text-xl text-navy font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2026-27 Conferences + Club Photo */}
      <section className="bg-blue-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-navy mb-12 text-center">
            2026–27 Conferences
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Conference List */}
            <ul className="divide-y divide-navy/20">
              {conferences.map((conf, idx) => (
                <li key={idx} className="flex justify-between items-baseline py-4">
                  <span className="text-2xl font-bold text-navy">{conf.name}</span>
                  <span className="text-lg text-navy">{conf.date}</span>
                </li>
              ))}
            </ul>
            {
                <img src="/media/clubphoto.png" alt="RCDSMUN club" className="w-full aspect-video object-cover rounded-xl shadow-lg" />
            }
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-navy mb-12 text-center">
            Awards Won by RCDS Delegates
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {awardsByConference.map((conf, idx) => (
              <div key={idx} className="bg-blue-50 rounded-xl shadow-lg p-8 flex flex-col">
                <h3 className="text-2xl font-bold text-navy">{conf.conference}</h3>
                <p className="text-navy mb-6">{conf.date}</p>

                <ul className="space-y-5 flex-grow">
                  {conf.awards.map((a, i) => (
                    <li key={i} className="flex items-start">
                      <div>
                        <p className="text-navy">
                          <span className="font-bold">{a.winner}</span> — {a.award}
                        </p>
                        <p className="text-navy text-sm">as {a.role}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                {conf.note && (
                  <p className="text-navy text-sm italic mt-6 pt-4 border-t border-navy/20">
                    {conf.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
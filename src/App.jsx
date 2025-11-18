import Card from "./comoponent/cardInsert";

const App = () => {
  const jobCards = [
    {
      company: "Amazon",
      logo: "https://cdn0.iconfinder.com/data/icons/most-usable-logos/120/Amazon-512.png",
      posted: "5 days ago",
      title: "Senior UI/UX Designer",
      type: "Part time",
      level: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India",
    },
    {
      company: "Google",
      logo: "https://cdn.iconscout.com/icon/free/png-256/google-203-675523.png",
      posted: "2 days ago",
      title: "Frontend Developer",
      type: "Full time",
      level: "Mid Level",
      pay: "$100/hr",
      location: "Bangalore, India",
    },
    {
      company: "Microsoft",
      logo: "https://cdn.iconscout.com/icon/free/png-256/microsoft-2-569313.png",
      posted: "1 week ago",
      title: "Backend Developer",
      type: "Full time",
      level: "Senior Level",
      pay: "$110/hr",
      location: "Hyderabad, India",
    },
    {
      company: "Netflix",
      logo: "https://cdn.iconscout.com/icon/free/png-256/netflix-8-569432.png",
      posted: "3 days ago",
      title: "Product Manager",
      type: "Full time",
      level: "Senior Level",
      pay: "$130/hr",
      location: "Mumbai, India",
    },
    {
      company: "Adobe",
      logo: "https://cdn.iconscout.com/icon/free/png-256/adobe-15-569287.png",
      posted: "4 days ago",
      title: "Graphic Designer",
      type: "Part time",
      level: "Mid Level",
      pay: "$90/hr",
      location: "Pune, India",
    },
    {
      company: "Facebook",
      logo: "https://cdn.iconscout.com/icon/free/png-256/facebook-201-675525.png",
      posted: "6 days ago",
      title: "Data Analyst",
      type: "Full time",
      level: "Junior Level",
      pay: "$80/hr",
      location: "Bangalore, India",
    },
    {
      company: "Tesla",
      logo: "https://cdn.iconscout.com/icon/free/png-256/tesla-3-569342.png",
      posted: "1 day ago",
      title: "Mechanical Engineer",
      type: "Full time",
      level: "Mid Level",
      pay: "$115/hr",
      location: "Delhi, India",
    },
    {
      company: "Spotify",
      logo: "https://cdn.iconscout.com/icon/free/png-256/spotify-11-569314.png",
      posted: "2 weeks ago",
      title: "Mobile App Developer",
      type: "Part time",
      level: "Junior Level",
      pay: "$95/hr",
      location: "Chennai, India",
    },
    {
      company: "Intel",
      logo: "https://cdn.iconscout.com/icon/free/png-256/intel-2-569370.png",
      posted: "5 days ago",
      title: "Embedded Systems Engineer",
      type: "Full time",
      level: "Senior Level",
      pay: "$120/hr",
      location: "Bangalore, India",
    },
    {
      company: "LinkedIn",
      logo: "https://cdn.iconscout.com/icon/free/png-256/linkedin-8-569305.png",
      posted: "3 days ago",
      title: "Content Strategist",
      type: "Part time",
      level: "Mid Level",
      pay: "$85/hr",
      location: "Mumbai, India",
    },
  ];

  return (
    <div id="parant-card-container">
      {jobCards.map((card, idx) => {
        return (
          <div key={idx}>
            <Card
              company={card.company}
              logo={card.logo}
              posted={card.posted}
              title={card.title}
              type={card.type}
              level={card.level}
              pay={card.pay}
              location={card.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;

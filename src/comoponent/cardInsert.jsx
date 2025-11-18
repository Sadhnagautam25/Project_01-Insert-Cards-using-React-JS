import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div>
      <div id="card">
        <div id="top">
          <div id="logo">
            <img src={props.logo} alt="logo" />
          </div>
          <button id="top-btn">
            Save <Bookmark size={20} />
          </button>
        </div>
        <div id="center">
          <div id="center-top">
            {" "}
            <h4>{props.company}</h4>
            <p>{props.posted}</p>
          </div>
          <div id="center-middle">
            <h1>{props.title}</h1>
          </div>
          <div id="center-bottom">
            <button>{props.type}</button>
            <button>{props.level}</button>
          </div>
        </div>
        <div id="bottom">
          <div id="pay">
            <span>{props.pay}</span>
            <p>{props.location}</p>
          </div>
          <div id="bottom-btn">Apply Now</div>
        </div>
      </div>
    </div>
  );
};

export default Card;

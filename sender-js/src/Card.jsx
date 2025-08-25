import PropTypes from "prop-types";

function Card(props) {
  return (
    <div className="card-cont">
      <h1>{props.headline}</h1>
      <p>{props.text}</p>
      <button type="submit">{props.button}</button>
    </div>
  );
}

Card.propTypes = {
  headline: PropTypes.string,
  text: PropTypes.string,
};

export default Card;

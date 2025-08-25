import PropTypes from "prop-types";

function Button(props) {
  let count = 0;

  const handleClick = (myName) => {
    if (count < 3) {
      count++;
      alert(`${myName}, you clicked me ${count} time/s! 🥱`);
    } else {
      alert(`${myName} stop clicking me! 😏`);
    }
  };

  return (
    <button onDoubleClick={() => handleClick(`Haven`)}>{props.button}</button>
  );
}

Button.propTypes = {
  button: PropTypes.string,
};

export default Button;

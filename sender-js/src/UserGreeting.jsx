import PropTypes from "prop-types";

function UserGreeting({ isLoggedIn = false, userName = "Guest", age = 0 }) {
  const welcmMsg = (
    <h2>
      Welcome to Kodeio, {userName} at {age}!
    </h2>
  );
  const loginMsg = <h2>Please log in to continue</h2>;
  return isLoggedIn ? welcmMsg : loginMsg;
}

UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  userName: PropTypes.string,
  age: PropTypes.number,
};

export default UserGreeting;

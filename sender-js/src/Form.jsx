const Form = () => {
  return (
    <div>
      <form className="form-cont">
        <div className="all-container">
          <label htmlFor="name">Enter your Full Name:</label>
          <input
            type="text"
            id="name"
            placeholder="Chibuzor Adebayo"
            name="name"
          />
        </div>
        <div className="all-container">
          <label htmlFor="email">Enter your Email:</label>
          <input
            type="email"
            id="email"
            placeholder="example@outlook.com"
            name="email"
          />
        </div>
        <div className="all-container">
          <label htmlFor="password">Enter your Password:</label>
          <input
            type="password"
            id="password"
            placeholder="**********"
            name="password"
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;

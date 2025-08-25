import Card from "./Card";
import Footer from "./Footer";
import Form from "./Form.jsx";
import Challenge from "./Challenge.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";
import Button from "./Button.jsx";
import MyCompo from "./MyCompo.jsx";
import Counter from "./Counter.jsx";
import ShoppingCart from "./ShoppingCart.jsx";
import "./App.css";

function App() {
  const cardsArr = [
    {
      subject: `AI Software Engineering`,
      aiArticle: `Sure! Here's a breakdown of typical AI/ML (Artificial Intelligence / Machine Learning) course contents, tools, and tech stacks involved.`,
      btn: `Get Started`,
    },
    {
      subject: `AI Graphic Design`,
      aiArticle: `Intelligence / Machine Learning) course contents, tools, and tech stacks involved.`,
      btn: `Get Started`,
    },
    {
      subject: `UI/UX Design`,
      aiArticle: `Intelligence / Machine Learning) course contents, UI/UX designs tools, and tech stacks involved.`,
      btn: `Get Started`,
    },
  ];

  // Array of fruits for the List component >>>
  const fruits = [
    { id: 1, name: "Apple", Calories: 95 },
    { id: 2, name: "Banana", Calories: 105 },
    { id: 3, name: "Strawberry", Calories: 57 },
    { id: 4, name: "Orange", Calories: 100 },
    { id: 5, name: "Watermelon", Calories: 55 },
  ];

  const veggies = [
    { id: 1, name: "Carrot", Calories: 41 },
    { id: 2, name: "Broccoli", Calories: 55 },
    { id: 3, name: "Spinach", Calories: 23 },
    { id: 4, name: "Potato", Calories: 77 },
    { id: 5, name: "Cucumber", Calories: 16 },
  ];

  return (
    <>
      <ShoppingCart />
      <Counter />

      {cardsArr.map((objAiData, idx) => (
        <Card
          key={idx}
          headline={objAiData.subject}
          text={objAiData.aiArticle}
          button={objAiData.btn}
        />
      ))}
      <Form />
      <UserGreeting isLoggedIn={true} age={20} userName={"Martha"} />
      <List items={fruits} category={"Fruits"} />
      <List items={veggies} category={"Vegetables"} />
      <Button button={"Get Started 😊"} />
      <MyCompo />
      <Footer />
    </>
  );
}

export default App;

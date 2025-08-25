import PropTypes from "prop-types";

function List({ category = "Category", items = [] }) {
  const printItemsList = items.map((listGoods) => {
    return (
      <li key={listGoods.id}>
        {listGoods.name}: <b>{listGoods.Calories}</b>
      </li>
    );
  });

  return (
    <>
      <h3>{category}</h3>
      <ol>{printItemsList}</ol>
    </>
  );
}

List.propTypes = {
  category: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      Calories: PropTypes.number,
    })
  ),
};

export default List;

import React from "react";

function ListItem(props) {
  return (
    <div>
      <input type="checkbox" />
      {!props.data.completed && <span>{props.data.task}</span>}
    </div>
  );
}

export default ListItem;

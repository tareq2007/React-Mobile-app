import React from 'react';
import { Link } from 'react-router-dom';

const ItemList = ({ note }) => {
  return (
    <Link to={`/note/${note.id}`}>
      <div className="notes-list-item">
        {/* Show title */}
        <h3>{note?.title || ""}</h3>

        {/* Optional: small body preview */}
        <p>
          {note?.body
            ? note.body.length > 50
              ? note.body.slice(0, 50) + "..."
              : note.body
            : "No content"}
        </p>

        {/* Show only date (no time) */}
        <small>
          {note?.updated
            ? new Date(note.updated).toISOString().split("T")[0]
            : ""}
        </small>
      </div>
    </Link>
  );
};

export default ItemList;

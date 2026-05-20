function OrderByAlphaButton({ onOrder }) {
  return (
    <button className="btn btn-primary" onClick={onOrder}>
      Alfabetisk ordning
    </button>
  );
}

export default OrderByAlphaButton;

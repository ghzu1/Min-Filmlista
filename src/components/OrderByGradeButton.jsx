function OrderByGradeButton({ onOrder }) {
  return (
    <button className="btn btn-primary ms-2" onClick={onOrder}>
      Betygsordning
    </button>
  );
}

export default OrderByGradeButton;

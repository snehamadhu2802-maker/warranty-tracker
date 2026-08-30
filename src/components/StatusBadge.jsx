function StatusBadge({
  purchaseDate,
  warrantyPeriod,
  warrantyUnit,
}) {
  const purchase = new Date(purchaseDate);
  const expiry = new Date(purchase);

  if (
    warrantyUnit === "Year" ||
    warrantyUnit === "Years"
  ) {
    expiry.setFullYear(
      expiry.getFullYear() + Number(warrantyPeriod)
    );
  } else {
    expiry.setMonth(
      expiry.getMonth() + Number(warrantyPeriod)
    );
  }

  const today = new Date();

  const timeDifference = expiry - today;

  const daysRemaining = Math.ceil(
    timeDifference / (1000 * 60 * 60 * 24)
  );

  let status;
  let badgeClass;

  if (daysRemaining < 0) {
    status = "Expired";
    badgeClass = "bg-danger";
  } else if (daysRemaining <= 30) {
    status = "Expiring Soon";
    badgeClass = "bg-warning text-dark";
  } else {
    status = "Active";
    badgeClass = "bg-success";
  }

  return (
    <span className={`badge ${badgeClass}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
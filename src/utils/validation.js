
// Check whether a value is empty
export function isRequired(value) {
  return (
    value !== undefined &&
    value !== null &&
    String(value).trim() !== ""
  );
}

// Validate passenger quantity
export function validateQuantity(quantity) {
  const number = Number(quantity);

  if (!isRequired(quantity)) {
    return "Passenger quantity is required.";
  }

  if (!Number.isInteger(number) || number <= 0) {
    return "Quantity must be a positive whole number.";
  }

  return "";
}

// Validate passenger route
export function validateRoute(departure, destination, availableRoutes) {
  if (!isRequired(departure) || !isRequired(destination)) {
    return "Please select both departure and destination.";
  }

  if (departure === destination) {
    return "Departure and destination cannot be the same.";
  }

  const routeExists = availableRoutes.some(
    (route) =>
      route.from === departure &&
      route.to === destination
  );

  if (!routeExists) {
    return "This route does not exist. Please select a registered route.";
  }

  return "";
}

// Validate passenger registration
export function validatePassenger(passenger, availableRoutes) {
  if (!isRequired(passenger.name)) {
    return "Passenger name is required.";
  }

  const routeError = validateRoute(
    passenger.departure,
    passenger.destination,
    availableRoutes
  );

  if (routeError) {
    return routeError;
  }

  const quantityError = validateQuantity(passenger.quantity);

  if (quantityError) {
    return quantityError;
  }

  return "";
}

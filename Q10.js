let status = "shipped";

switch (status) {
    case "pending":
        console.log("Your order is pending.");
        break;

    case "confirmed":
        console.log("Your order has been confirmed.");
        break;

    case "shipped":
        console.log("Your order has been shipped.");
        break;

    case "delivered":
        console.log("Your order has been delivered.");
        break;

    case "cancelled":
        console.log("Your order has been cancelled.");
        break;

    default:
        console.log("Invalid Order Status");
}
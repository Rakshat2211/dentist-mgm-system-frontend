import type { PaymentStatus } from "../../types/billingTypes";

export function getPaymentStatus(
    amount: number,
    paid: number
): PaymentStatus {
    if (paid <= 0) {
        return "Pending";
    }

    if (paid >= amount) {
        return "Paid";
    }

    return "Partial";
}
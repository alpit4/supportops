import type { Ticket} from "./tickets.type";
import type { TicketStatus, TicketPriority, BadgeDisplay } from "./tickets.type";

export const ticketsData: Ticket[] = [
        {
            id: 1,
            subject: "Sample Ticket",
            customer: "John Doe",
            status: "Open",
            priority: "Medium",
            assignee: "John Doe"
        },
        {
            id: 2,
            subject: "Another Ticket",
            customer: "Jane Smith",
            status: "Pending",
            priority: "High",
            assignee: "Jane Smith"  
        },
        {
            id: 3,
            subject: "Third Ticket",
            customer: "Alice Johnson",
            status: "Resolved",
            priority: "Low",
            assignee: "Alice Johnson"
        },
        {
            id: 4,
            subject: "Fourth Ticket",
            customer: "Bob Brown",
            status: "Open",
            priority: "Medium",
            assignee: "Bob Brown"
        },
        {
            id: 5,
            subject: "Fifth Ticket",
            customer: "Charlie Davis",
            status: "Pending",
            priority: "High",
            assignee: null
        }
    ]

export const statusDisplay: Record<TicketStatus, BadgeDisplay> = {
    Open: { label: "Open", badgeClassName: "bg-green-100 text-green-800" },
    Pending: { label: "Pending", badgeClassName: "bg-yellow-100 text-yellow-800" },
    Resolved: { label: "Resolved", badgeClassName: "bg-blue-100 text-blue-800" }
};

export const priorityDisplay: Record<TicketPriority, BadgeDisplay> = {
    Low: { label: "Low", badgeClassName: "bg-purple-100 text-purple-800" },
    Medium: { label: "Medium", badgeClassName: "bg-orange-100 text-orange-800" },
    High: { label: "High", badgeClassName: "bg-red-100 text-red-800" }
};



import type { Ticket} from "./tickets.type";

const ticketsData: Ticket[] = [
        {
            id: 1,
            subject: "Sample Ticket",
            customer: "John Doe",
            status: "Open",
            priority: "High",
            assignee: "John Doe"
        },
        {
            id: 2,
            subject: "Another Ticket",
            customer: "Jane Smith",
            status: "Resolved",
            priority: "Low",
            assignee: "Jane Smith"  
        },
        {
            id: 3,
            subject: "Third Ticket",
            customer: "Alice Johnson",
            status: "Pending",
            priority: "Medium",
            assignee: "Alice Johnson"
        },
        {
            id: 4,
            subject: "Fourth Ticket",
            customer: "Bob Brown",
            status: "Open",
            priority: "High",
            assignee: "Bob Brown"
        },
        {
            id: 5,
            subject: "Fifth Ticket",
            customer: "Charlie Davis",
            status: "Resolved",
            priority: "Low",
            assignee: null
        }
    ]


export const StatusPriority: Record<Ticket["status"], string> = {
    Open: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Resolved: "bg-blue-100 text-blue-800"
}

export const severity: Record<Ticket["priority"], string> = {
    Low : "bg-purple-100 text-purple-800",
    Medium: "bg-orange-100 text-orange-800",
    High: "bg-red-100 text-red-800"
}


export default ticketsData;

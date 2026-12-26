export type Ticket = {
    id: number;
    subject: string;
    customer: string;
    status: "Open" | "Pending" | "Resolved";
    priority: "Low" | "Medium" | "High";
    assignee: string | null;
};

export type TicketTableProps = {
    tickets: Ticket[];
};

export type Ticket = {
    id: number;
    subject: string;
    customer: string;
    status: TicketStatus;
    priority: TicketPriority;
    assignee: string | null;
};

export type TicketStatus = "Open" | "Pending" | "Resolved";

export type TicketPriority = "Low" | "Medium" | "High";

export type BadgeDisplay = {
    label: string,
    badgeClassName: string;
}

export type TicketTableProps = {
    tickets: Ticket[];
};

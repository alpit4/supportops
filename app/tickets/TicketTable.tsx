'use client';

import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { TicketTableProps } from "./tickets.type";
import { StatusPriority, severity } from "./tickets.const";
import { useState } from "react";

const TicketTable = ({ tickets }: TicketTableProps) => {

    const [query, setQuery] = useState("");
    
    const normalizedQuery = query.trim().toLowerCase();

    const filteredTickets = normalizedQuery === "" ? tickets :
    tickets.filter((ticket) => {
        const fields = [
            ticket.subject,
            ticket.customer,
            ticket.status,
            ticket.priority,
            ticket.assignee ?? "Unassigned"
        ];
        return fields.some(field => field.toLowerCase().includes(normalizedQuery));
    });

    return (
        <>
        <div className="mb-4">
            <label htmlFor="ticket-search" className="mb-1 block text-sm font-medium">
                Search tickets
            </label>
        <input
            type="text"
            placeholder="Search tickets by Subject, customer, status, priority and Assignee"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mb-4 p-2 border rounded-md w-full"
        />
        </div>
        <div className="w-full table-auto border-2 rounded-md">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Assignee</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tickets.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={6} className="py-6 text-center">
                            No tickets available
                        </TableCell>
                    </TableRow>
                )}
                {tickets.length > 0 && filteredTickets.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={6} className="py-6 text-center">
                            No tickets match your Search
                        </TableCell>
                    </TableRow>
                ) : (
                    filteredTickets.map((ticket) => (
                        <TableRow key={ticket.id}>
                            <TableCell>{ticket.id}</TableCell>
                            <TableCell>{ticket.subject}</TableCell>
                            <TableCell>{ticket.customer}</TableCell>
                            <TableCell><Badge className={StatusPriority[ticket.status]}>{ticket.status}</Badge></TableCell>
                            <TableCell><Badge className={severity[ticket.priority]}>{ticket.priority}</Badge></TableCell>
                            <TableCell>{ticket.assignee ?? "Unassigned"}</TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
        </div>
        </>
    );
};

export default TicketTable;

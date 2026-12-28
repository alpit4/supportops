'use client';

import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { TicketStatus, TicketPriority, TicketTableProps } from "./tickets.type";
import {statusDisplay, priorityDisplay} from "./tickets.const";
import { useState } from "react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem } from "@/components/ui/select";
import type { Ticket } from "./tickets.type";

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

    const statusOptions = Object.keys(statusDisplay) as Ticket["status"][];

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
        <Select>
            <SelectTrigger className="w-full">
                <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {statusOptions.map((status) => (
                        <SelectItem key={status} value={status}>
                            {statusDisplay[status].label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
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
                            <TableCell><Badge className={statusDisplay[ticket.status].badgeClassName}>{ticket.status}</Badge></TableCell>
                            <TableCell><Badge className={priorityDisplay[ticket.priority].badgeClassName}>{ticket.priority}</Badge></TableCell>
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

import TicketTable from "./TicketTable";
import {ticketsData} from "./tickets.const";

const TicketsPage = () => {
    return (
        <main className="p-4 mx-auto w-full max-w-6xl">
            <h1 className="mb-4 text-lg font-semibold">Tickets</h1>
            <TicketTable tickets={ticketsData} />
        </main>
    );
};

export default TicketsPage;

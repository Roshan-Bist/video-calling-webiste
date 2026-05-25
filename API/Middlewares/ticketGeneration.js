const InvoiceModel = require('../Models/SystemModels/invoiceModel/invoicemodel');



const getTicketNumber = async (prefix,eventId) => {
    let ticketNumber = `${prefix}-001`;
    const filterQuery = {
        eventId:eventId,
    }

    try {
        const latestRecord = await InvoiceModel.findOne(filterQuery, 'tickets', {
            sort: { createdDateTime: -1 }
        });

        if (latestRecord && latestRecord.tickets) {
            const splittedId = latestRecord.tickets.split('-');
            if (splittedId.length > 1) {
                let isExist = true;
                let ticketCount = parseInt(splittedId[1], 10);
                if (Number.isNaN(ticketCount)) ticketCount = 1;

                do {
                    ticketCount += 1;
                    ticketNumber = ticketCount.toString().padStart(3, '0'); // Assuming a fixed length of 3 digits
                    ticketNumber = `${prefix}-${ticketNumber}`;
                    // eslint-disable-next-line no-await-in-loop
                    isExist = await TicketModel.findOne({
                        ticketNumber
                    });
                } while (isExist);
            }
        }

        return ticketNumber;
    } catch (error) {
        console.error('Error generating ticket number:', error);
        throw error; // Rethrow the error to handle it at the caller's level
    }
};



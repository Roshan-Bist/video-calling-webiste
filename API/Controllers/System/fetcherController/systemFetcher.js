const { StatusCodes } = require("http-status-codes");
const customerModel = require("../../../Models/UsersModels/userModel");

const fetchCustomers = async (req, res) => {
    const customers = await customerModel.find({});
    const { lastSix,organizers } = req.query;

    if (lastSix) {

        const monthDecreaser = (date, number) => {
            date.setDate(1);
            date.setMonth(date.getMonth() - number);
            return date;
        }


        // Calculate the date 6 months ago
        const currentDate = new Date();
        const oneDateAgo = monthDecreaser(new Date(), 1);
        const twoDateAgo = monthDecreaser(new Date(), 2);
        const threeDateAgo = monthDecreaser(new Date(), 3);
        const fourDateAgo = monthDecreaser(new Date(), 4);
        const fiveDateAgo = monthDecreaser(new Date(), 5);

        const currentMonthUsers = customers.filter(item => item.createdAt.getMonth() === currentDate.getMonth() && item.createdAt.getFullYear() === currentDate.getFullYear());
        const firstMonthUsers = customers.filter(item => item.createdAt.getMonth() === oneDateAgo.getMonth() && item.createdAt.getFullYear() === oneDateAgo.getFullYear());
        const secondMonthUsers = customers.filter(item => item.createdAt.getMonth() === twoDateAgo.getMonth() && item.createdAt.getFullYear() === twoDateAgo.getFullYear());
        const thirdMonthUsers = customers.filter(item => item.createdAt.getMonth() === threeDateAgo.getMonth() && item.createdAt.getFullYear() === threeDateAgo.getFullYear());
        const fourthMonthUsers = customers.filter(item => item.createdAt.getMonth() === fourDateAgo.getMonth() && item.createdAt.getFullYear() === fourDateAgo.getFullYear());
        const fifthMonthUsers = customers.filter(item => item.createdAt.getMonth() === fiveDateAgo.getMonth() && item.createdAt.getFullYear() === fiveDateAgo.getFullYear());


        const barFormat = [
            {
                name: currentDate.toLocaleString('default', { month: 'short' }),
                customers: currentMonthUsers.length
            },
            {
                name: oneDateAgo.toLocaleString('default', { month: 'short' }),
                customers: firstMonthUsers.length
            },
            {
                name: twoDateAgo.toLocaleString('default', { month: 'short' }),
                customers: secondMonthUsers.length
            },
            {
                name: threeDateAgo.toLocaleString('default', { month: 'short' }),
                customers: thirdMonthUsers.length
            },
            {
                name: fourDateAgo.toLocaleString('default', { month: 'short' }),
                customers: fourthMonthUsers.length
            },
            {
                name: fiveDateAgo.toLocaleString('default', { month: 'short' }),
                customers: fifthMonthUsers.length
            }
        ]

        return res.status(StatusCodes.OK).json({ barFormat: barFormat });

    }


    if (!customers) res.status(StatusCodes.OK).json({ message: "No customers currently", total: 0 });
    else res.status(StatusCodes.OK).json({ customers: customers, total: (customers) ? customers.length : 0 });
}

 
const fetchOrganization = async (req, res) => {
    const organizationModel=require("../../../Models/OrganizerModels/organisationModel");

    const {searchPattern, searchField } = req.query;
    const queryObject={};

    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;
    
    const initialQuery = organizationModel.find(queryObject);
    initialQuery.skip(skipBy).limit(limit);
    const organizations = await initialQuery;

    if (!organizations) res.status(StatusCodes.OK).json({ message: "No organizations currently", total: 0 });
    else res.status(StatusCodes.OK).json({ organizations: organizations, total: (organizations) ? organizations.length : 0 });
}

const fetchRoles = async (req, res) => {
}

module.exports = { fetchCustomers, fetchOrganization};  
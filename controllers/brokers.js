const editAddBroker = require('../models/Admin/broker.js');
// let brokers = [];

exports.brokerPageController = (req, res, next) => {
    // editAddBroker.fetchAll(brokers => {
        editAddBroker.fetchAll((brokers) => {
            res.render('brokers', {
                editAddBroker: brokers,
                currentPage: 'brokers',
                title: 'Top Brokers'
            });
        // })
        console.log('Fetched brokers:', brokers[0].brokerDataTags);


    });
};
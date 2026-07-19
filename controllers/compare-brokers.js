const editAddBroker = require('../models/Admin/broker.js');
exports.compareBrokersPageController = (req, res, next) => {
    
    editAddBroker.fetchAll((brokers) => {
        res.render('compare-brokers', {
           editAddBroker: brokers,
        currentPage: 'compare-brokers',
        title: 'Compare Brokers'
        });
        // })
        console.log('Fetched brokers:', brokers);


    });
};
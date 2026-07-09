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
        console.log('Fetched brokers:', brokers);


    });
};

exports.readMoreBrokerPageController = (req, res, next) => {
    const brokerId = req.params.j; // Extract the broker ID from the URL parameters

    editAddBroker.findByid(brokerId, fetchedBroker => {
            console.log('Broker Found by Id', brokerId, fetchedBroker);


        if (!fetchedBroker) {
            res.redirect('/error404'); // Redirect to 404 page if home not found
        } else {
            console.log('Broker Found by Id', fetchedBroker);

            res.render('broker-review', {
                editAddBroker: fetchedBroker,
                title: fetchedBroker.brokerName,
                currentPage: fetchedBroker.brokerName
            })
        }
    })
}

exports.postDeleteBrokerController = (req, res, next) => {
    // 1. Extract the broker ID from the URL parameters
    const deleteBrokerId = req.params.h; 

    // 2. Call the delete method from your Model
    editAddBroker.deleteById(deleteBrokerId, () => {
        // 3. Redirect back to the main list page after successful deletion
        res.redirect('/brokers'); 
    });
};



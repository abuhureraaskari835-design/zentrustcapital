const path = require('path');
const rootdir = require('../../utils/pathutils');
const fs = require('fs');
const dataFilePath = path.join(rootdir, 'data', 'brokers.json');

module.exports = class editAddBroker {
    constructor(brokerDataTags, brokerName, brokerEditorsPick, brokerLogo, brokerDescription, brokerRating, brokerTags, brokerLeverage, brokerMinDeposit, brokerMinSpread) {
        this.brokerDataTags = brokerDataTags;
        this.brokerName = brokerName;
        this.brokerEditorsPick = brokerEditorsPick;
        this.brokerLogo = brokerLogo;
        this.brokerDescription = brokerDescription;
        this.brokerRating = brokerRating;
        this.brokerTags = brokerTags;
        this.brokerLeverage = brokerLeverage;
        this.brokerMinDeposit = brokerMinDeposit;
        this.brokerMinSpread = brokerMinSpread;
    }

    save() {
        // editAddBroker.fetchAll((brokers)=>{
        //     this.brokerId = Math.random().toString();
        //     brokers.push(this);
        //     fs.writeFile(dataFilePath, JSON.stringify(this), (err) => {
        //     if (err) {
        //         console.error('Error saving broker data:', err);
        //     } else {
        //         console.log('Broker data saved successfully.');
        //     }
        // });
        // })
        // let brokers = [];

        console.log('Save method executed');
        editAddBroker.fetchAll((brokers) => {
            this.id = Math.random().toString(); // Generate a unique ID for the home
            console.log('editAddBroker.fetchAll executed');

            brokers.push(this);

            fs.writeFile(dataFilePath, JSON.stringify(brokers), error => {
                if (error) {
                    console.error('Error writing Broker data to file:', error);
                } else {
                    console.log('Write File Callback executed');
                    console.log('Broker data saved successfully.');
                    // cb();
                }
            });
        })

    }

    static fetchAll(callback) {
        fs.readFile(dataFilePath, (err, fileContent) => {
            if (err) {
                console.error('Error reading broker data:', err);
                callback([]);
            } else {
                const brokers = JSON.parse(fileContent);
                callback(brokers);
                console.log('File read successfully.');

            }
        });
    }

    static findByid(brokerId, callback) {
        editAddBroker.fetchAll(brokerFetch => {
            const brokerFound = brokerFetch.find(broker => broker.id === brokerId);
            callback(brokerFound);
        })
    }

    static deleteById(deleteBrokerId, callback) {
        // 1. Get the entire list of brokers
        editAddBroker.fetchAll(brokers => {
            // 2. Filter out the broker you want to remove
            const updatedBrokers = brokers.filter(broker => broker.id !== deleteBrokerId);

            // 3. Directly overwrite the file with the clean list
            fs.writeFile(dataFilePath, JSON.stringify(updatedBrokers), error => {
                if (error) {
                    console.error('Error deleting broker data:', error);
                } else {
                    console.log('Broker deleted successfully.');
                    callback(); // Execute the callback to redirect the page
                }
            });
        });
    }


}
const Country=require('country-state-city').Country;
const State=require('country-state-city').State;
const City=require('country-state-city').City;



const MongoClient=require('mongodb').MongoClient;

MongoClient.connect('mongodb://localhost:27017/',function(err,db){
    if(err) throw err;
    var dbo=db.db('dependentData');

    var countriesBulk=dbo.collection('countries').initializeOrderedBulkOp();

    var countries=Country.getAllCountries();

    countries.forEach(country=>{
        countriesBulk.insert({name:country.name,short_name:country.isoCode});
    });
    countriesBulk.execute();
    console.log('Countries Inserted');

    var statesBulk=dbo.collection('states').initializeOrderedBulkOp();

    var states=Country.getAllStates();

    states.forEach(state=>{
        statesBulk.insert({name:state.name,country_short_name:state.countryCode});
    });
    statesBulk.execute();
    console.log('States Inserted');

    var citiesBulk=dbo.collection('cities').initializeOrderedBulkOp();

    var cities=Country.getAllCities();

    cities.forEach(city=>{
        citiesBulk.insert({name:city.name,state_short_name:state.stateCode});
    });
    citiesBulk.execute();
    console.log('Cities Inserted');
});
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const poiSchema = require('../schemas/poi.schema.json');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const validatePoi = ajv.compile(poiSchema);


describe('Open Charge Map API - POI', () => {

const requestedLatitude = 44.7866;
const requestedLongitude = 20.4489;
const requestedDistance = 10;

  it('should return charging stations successfully', () => {

    cy.env(['apiKey']).then((env) => {

      cy.request({
        method: 'GET',
        url: '/poi/',
        qs: {
          key: env.apiKey,
          latitude: requestedLatitude,
          longitude: requestedLongitude,
          
          distance: requestedDistance,
          maxresults: 10
        }
      }).then((response) => {

        cy.log(`Status code: ${response.status}`);
        cy.log(`Response time: ${response.duration}ms`);

        cy.log(JSON.stringify(response.body, null, 2));

        const isValid = validatePoi(response.body);

        expect(
        isValid,
        JSON.stringify(validatePoi.errors, null, 2)
        ).to.be.true;

        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(1000);
        expect(response.body).to.be.an('array');
        expect(response.body).to.have.length.greaterThan(0);
        expect(response.body).to.have.length.at.most(10);

        response.body.forEach((poi) => {
            expect(poi.ID).to.be.a('number');
            expect(poi.UUID).to.be.a('string');

            expect(poi.AddressInfo).to.be.an('object');
            expect(poi.AddressInfo.Latitude).to.be.a('number');
            expect(poi.AddressInfo.Longitude).to.be.a('number');
            expect(poi.AddressInfo.Distance).to.be.a('number');

            expect(poi.AddressInfo.Latitude).to.be.within(
                requestedLatitude - 0.1,
                requestedLatitude + 0.1
        );

            expect(poi.AddressInfo.Longitude).to.be.within(
                requestedLongitude - 0.1,
                requestedLongitude + 0.1
        );

            expect(poi.Connections).to.be.an('array');

            expect(poi.AddressInfo.Distance).to.be.at.most(requestedDistance);
        });

      });

    });

  });

});

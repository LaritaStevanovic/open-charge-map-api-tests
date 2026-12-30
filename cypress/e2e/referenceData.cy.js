
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const referenceDataSchema = require('../schemas/referenceData.schema.json');

// Initialize JSON Schema validator
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const validateReferenceData = ajv.compile(referenceDataSchema);

describe('Open Charge Map API - Reference Data', () => {
  it('should return valid reference data successfully', () => {
    cy.env(['apiKey']).then((env) => {
      cy.request({
        method: 'GET',
        url: '/referencedata/',
        qs: {
          key: env.apiKey
        }
      }).then((response) => {

        // Log response details for debugging
        cy.log(`Status code: ${response.status}`);
        cy.log(`Response time: ${response.duration}ms`);

        // Validate response structure against JSON Schema
        const isValid = validateReferenceData(response.body);
        expect(
          isValid,
          JSON.stringify(validateReferenceData.errors, null, 2)
        ).to.be.true;

        // Validate HTTP response and response time
        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(1000);
        expect(response.body).to.be.an('object');

        const data = response.body;

        // Define reference data arrays to validate
        const referenceArrays = [
          'ChargerTypes',
          'ConnectionTypes',
          'CurrentTypes',
          'Countries',
          'DataProviders',
          'Operators',
          'StatusTypes',
          'SubmissionStatusTypes',
          'UsageTypes',
          'UserCommentTypes',
          'CheckinStatusTypes',
          'DataTypes'
        ];

        referenceArrays.forEach((field) => {

          // Verify each reference data array is present and non-empty
          expect(data[field], `${field} should not be empty`)
            .to.be.an('array')
            .and.not.be.empty;

          // Verify IDs are unique within each reference data array
          const ids = data[field].map(item => item.ID);
          expect(
            new Set(ids).size,
            `${field} should have unique IDs`
          ).to.eq(ids.length);

          // Validate required properties of each reference data entry
          data[field].forEach((item) => {
            expect(item.ID).to.be.a('number');
            expect(item.Title).to.be.a('string').and.not.be.empty;
          });
        });

        // Verify Serbia exists in the country reference data
        const serbia = data.Countries.find(
          country => country.ISOCode === 'RS'
        );
        expect(serbia).to.exist;
        expect(serbia.Title).to.eq('Serbia');

        // Verify metadata fields reference existing DataType IDs
        const dataTypeIds = data.DataTypes.map(item => item.ID);

        data.MetadataGroups.forEach((group) => {
          group.MetadataFields.forEach((field) => {
            expect(
              dataTypeIds,
              `Metadata field ${field.Title} should reference an existing DataType`
            ).to.include(field.DataTypeID);
          });
        });
      });
    });
  });
});

const { getParam } = require('/opt/nodejs/config');

// Example: fetch one SSM parameter using the shared config service.
// Full SSM name will be: <SSM_PREFIX from env>/<PARAM_NAME>
// With current env: /testus/s3-bucket-arn
const PARAM_NAME = '/s3-bucket/arn';

exports.handler = async (event) => {


  const value = await getParam(PARAM_NAME);
  console.log('Hello from Node.js 22 Lambda using a layer and config service!',value);
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: 'hello',
      parameterName: PARAM_NAME,
      parameterValue: value,
    }),
  };
};


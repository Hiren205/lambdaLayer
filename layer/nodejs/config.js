const { SSMClient, GetParameterCommand } = require('@aws-sdk/client-ssm');

const ssmClient = new SSMClient();

async function getConfig(prefix, paramName) {
  // Lambda passes both prefix and paramName; layer does not hardcode them.
  // Example: prefix="/testus", paramName="s3-bucket-arn" => "/testus/s3-bucket-arn"
  const cleanPrefix = String(prefix || '').replace(/\/+$/, '');
  const cleanName = String(paramName || '').replace(/^\/+/, '');
  const fullName = `${cleanPrefix}/${cleanName}`;

  const command = new GetParameterCommand({
    Name: fullName,
    WithDecryption: true,
  });

  const response = await ssmClient.send(command);
  const value = response.Parameter && response.Parameter.Value ? response.Parameter.Value : null;

  return {
    name: fullName,
    value,
  };
}

module.exports = {
  getConfig,
};


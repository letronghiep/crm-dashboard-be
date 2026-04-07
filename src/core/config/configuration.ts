import { readFileSync } from 'fs';
import { join } from 'path';
import * as yaml from 'js-yaml';

const YAML_CONFIG_FILENAME = 'config.yaml';
export default () => {
  const config = yaml.load(readFileSync(join(__dirname, YAML_CONFIG_FILENAME), 'utf-8')) as Record<
    string,
    any
  >;
  // const port: number = config.http.port as number;
  if (config.http.port < 1024 || config.http.port > 49151) {
    throw new Error('HTTP port must be between 1024 and 49151');
  }

  return config;
};

import { registerAs } from "@nestjs/config";
import { readFileSync } from "fs";
import { join } from "path";
import * as yaml from 'js-yaml';

const YAML_CONFIG_FILENAME = 'config.yaml';

export default registerAs('database', () => {
    const config = yaml.load(
        readFileSync(join(__dirname, YAML_CONFIG_FILENAME), 'utf-8')
    ) as Record<string, any>;

    const { url, port, database } = config.db.mongodb;
    
    return {
        uri: `mongodb://${url}:${port}/${database}`
    };
})
import { Injectable } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import appConfig from './config';

const { appName } = appConfig;

@Injectable()
export class AppService {
  private async getCurrentVersion(): Promise<string> {
    const packageJsonPath = join(__dirname, '..', '..', 'package.json');
    const fileData = await readFile(packageJsonPath, { encoding: 'utf8' });
    const packageJson = JSON.parse(fileData);
    return packageJson.version;
  }

  async getHello(): Promise<string> {
    return `${appName} backend API server v${await this.getCurrentVersion()}`;
  }
}

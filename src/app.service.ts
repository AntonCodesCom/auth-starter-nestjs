import { Injectable } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

@Injectable()
export class AppService {
  private async getCurrentVersion(): Promise<string> {
    const packageJsonPath = join(__dirname, '..', '..', 'package.json');
    const fileData = await readFile(packageJsonPath, { encoding: 'utf8' });
    const packageJson = JSON.parse(fileData);
    return packageJson.version;
  }

  async getHello(): Promise<string> {
    return `Auth Starter backend API server v${await this.getCurrentVersion()}`;
  }
}

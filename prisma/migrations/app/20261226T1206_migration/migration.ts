#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/0958f531e76f85db7cb448434b2f0c77fa48ed383adf74385e2591a2e55fce31/contract';
import endContract from '../../snapshots/0958f531e76f85db7cb448434b2f0c77fa48ed383adf74385e2591a2e55fce31/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/1cfc5cc0064eca40fa741cab3d5e7ba8efe6b6e74bd26696771f49542cd6dd8b/contract';
import startContract from '../../snapshots/1cfc5cc0064eca40fa741cab3d5e7ba8efe6b6e74bd26696771f49542cd6dd8b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropNotNull({ schema: 'public', table: 'User', column: 'phone' })];
  }
}

MigrationCLI.run(import.meta.url, M);

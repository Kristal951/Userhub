#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/1cfc5cc0064eca40fa741cab3d5e7ba8efe6b6e74bd26696771f49542cd6dd8b/contract';
import endContract from '../../snapshots/1cfc5cc0064eca40fa741cab3d5e7ba8efe6b6e74bd26696771f49542cd6dd8b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/49482e87ebb3b53f5e5e5ee06afd614a5ef354f9cd87faa55481b36dffbea089/contract';
import startContract from '../../snapshots/49482e87ebb3b53f5e5e5ee06afd614a5ef354f9cd87faa55481b36dffbea089/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('bio', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('profile', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'phone',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

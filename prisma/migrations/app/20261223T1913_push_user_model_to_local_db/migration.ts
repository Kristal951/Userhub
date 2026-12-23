#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/49482e87ebb3b53f5e5e5ee06afd614a5ef354f9cd87faa55481b36dffbea089/contract';
import endContract from '../../snapshots/49482e87ebb3b53f5e5e5ee06afd614a5ef354f9cd87faa55481b36dffbea089/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/8e02e65cf50453b19a565de8fdcc54a6aade8a7dfbaa44035686b2547dbeb0ac/contract';
import startContract from '../../snapshots/8e02e65cf50453b19a565de8fdcc54a6aade8a7dfbaa44035686b2547dbeb0ac/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.enableRowLevelSecurity({ schema: 'public', table: 'User' })];
  }
}

MigrationCLI.run(import.meta.url, M);

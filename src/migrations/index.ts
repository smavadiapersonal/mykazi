import * as migration_20261215_205042_initial from './20261215_205042_initial';

export const migrations = [
  {
    up: migration_20261215_205042_initial.up,
    down: migration_20261215_205042_initial.down,
    name: '20261215_205042_initial'
  },
];

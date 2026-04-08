import { Db } from 'mongodb';
import { MigrationInterface } from 'mongo-migrate-ts';

export class AddRoleCode1775663226682 implements MigrationInterface {
  public async up(db: Db): Promise<void | never> {
    await db.collection('roles').updateMany(
    { code: { $exists: false } },
    {
      $set: {
        code: 'DEFAULT_ROLE',
      },
    },
  );
  }

  public async down(db: Db): Promise<void | never> {
    await db.collection('roles').updateMany(
    {},
    {
      $unset: {
        code: '',
      },
    },
  );
  }
}

import type { Pool } from 'pg';
import type { OwnerInput } from './editOwnerValidation.js';

export interface OwnerRecord {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  city: string;
  telephone: string;
}

export class EditOwnerQuery {
  constructor(private readonly pool: Pool) {}

  async execute(ownerId: number, input: OwnerInput): Promise<OwnerRecord | null> {
    const client = await this.pool.connect();
    try {
      const fetchResult = await client.query<OwnerRecord>(
        `SELECT id, first_name, last_name, address, city, telephone
         FROM owners
         WHERE id = $1`,
        [ownerId],
      );

      if (fetchResult.rowCount === 0) {
        return null;
      }

      const updateResult = await client.query(
        `UPDATE owners
         SET first_name = $1, last_name = $2, address = $3, city = $4, telephone = $5
         WHERE id = $6
         RETURNING id, first_name, last_name, address, city, telephone`,
        [input.firstName, input.lastName, input.address, input.city, input.telephone, ownerId],
      );

      return updateResult.rows[0];
    } finally {
      client.release();
    }
  }
}

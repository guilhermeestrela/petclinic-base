import type { Pool } from 'pg';

export interface OwnerProfile {
  id: number;
  firstName: string;
  lastName: string;
  city: string;
  telephone: string;
  pets: PetSummary[];
}

export interface PetSummary {
  id: number;
  name: string;
  birthDate: string | null;
  typeId: number;
  type: string;
  visits: VisitSummary[];
}

export interface VisitSummary {
  id: number;
  visitDate: string;
  description: string;
}

export class OwnerProfileQuery {
  constructor(private readonly pool: Pool) {}

  async execute(ownerId: number): Promise<OwnerProfile | null> {
    const owner = await this.fetchOwner(ownerId);
    if (!owner) {
      return null;
    }

    const pets = await this.fetchPetsForOwner(ownerId);

    return {
      id: owner.id,
      firstName: owner.first_name,
      lastName: owner.last_name,
      address: owner.address,
      city: owner.city,
      telephone: owner.telephone,
      pets,
    };
  }

  private async fetchOwner(ownerId: number) {
    const result = await this.pool.query(
      `SELECT id, first_name, last_name, address, city, telephone
       FROM owners
       WHERE id = $1`,
      [ownerId]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0];
  }

  private async fetchPetsForOwner(ownerId: number) {
    const petsResult = await this.pool.query(
      `SELECT p.id, p.name, TO_CHAR(p.birth_date, 'YYYY-MM-DD') AS birth_date, p.type_id, pt.name AS type
       FROM pets p
       JOIN types pt ON p.type_id = pt.id
       WHERE p.owner_id = $1
       ORDER BY p.name`,
      [ownerId]
    );

    const pets: PetSummary[] = [];

    for (const pet of petsResult.rows) {
      const visits = await this.fetchVisitsForPet(pet.id);
      pets.push({
        id: pet.id,
        name: pet.name,
        birthDate: pet.birth_date,
        typeId: pet.type_id,
        type: pet.type,
        visits,
      });
    }

    return pets;
  }

  private async fetchVisitsForPet(petId: number) {
    const result = await this.pool.query(
      `SELECT id, TO_CHAR(visit_date, 'YYYY-MM-DD') AS visit_date, description
       FROM visits
       WHERE pet_id = $1
       ORDER BY visit_date DESC`,
      [petId]
    );

    return result.rows.map((row: { id: number; visit_date: string; description: string }) => ({
      id: row.id,
      visitDate: row.visit_date,
      description: row.description,
    }));
  }
}

import { validateReservation } from '../validation';

describe('validateReservation', () => {
  it('should return null for valid data', () => {
    const validData = {
      name: 'John Doe',
      email: 'john.doe@example.com',
      datetime: '2025-12-25T10:00',
    };
    expect(validateReservation(validData)).toBeNull();
  });

  it('should return an error if name is missing', () => {
    const invalidData = {
      name: '  ',
      email: 'john.doe@example.com',
      datetime: '2025-12-25T10:00',
    };
    expect(validateReservation(invalidData)).toBe('Le nom est requis.');
  });

  it('should return an error for an invalid email', () => {
    const invalidData = {
      name: 'Jane Doe',
      email: 'invalid-email',
      datetime: '2025-12-25T10:00',
    };
    expect(validateReservation(invalidData)).toBe('Email invalide.');
  });

  it('should return an error if datetime is missing', () => {
    const invalidData = {
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      datetime: '',
    };
    expect(validateReservation(invalidData)).toBe("La date et l'heure sont requises.");
  });
}); 